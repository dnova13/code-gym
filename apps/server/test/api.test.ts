import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import type { FastifyInstance } from "fastify";
import { buildApp } from "../src/app.ts";
import { ensureAdmin } from "../src/auth.ts";
import { learning } from "../src/config.ts";
import { answerCode, blankCode, loadContent } from "../src/content.ts";
import { openDb, type Db } from "../src/db.ts";
import { DAY_MS, dayKey } from "../src/learning.ts";
import { RunnerError, type RunRequest, type Runner } from "../src/runner.ts";

const content = await loadContent();
const PASSWORD = "correct-horse-1";
const INITIAL = "first-login-only-1";
let db: Db;
let app: FastifyInstance;
let runner: Runner;
let requests: RunRequest[];

const printing = (outputs: string[]): Runner => async () => ({
  compile: { ok: true, output: "" },
  cases: outputs.map((stdout) => ({ status: "ok", exitCode: 0, stdout, stderr: "", timeMs: 1 })),
  artifacts: [],
});

beforeEach(async () => {
  db = openDb(":memory:");
  await ensureAdmin(db, INITIAL);
  requests = [];
  runner = printing([""]);
  app = await buildApp({ db, content, runner: (r) => (requests.push(r), runner(r)) });
});

class Client {
  cookie = "";
  async call(method: "GET" | "POST" | "PUT" | "DELETE", url: string, payload?: object, headers: Record<string, string> = {}) {
    const res = await app.inject({ method, url, payload, headers: { ...headers, ...(this.cookie && { cookie: this.cookie }) } });
    const set = res.cookies.find((c) => c.name === "code_gym_session");
    if (set) this.cookie = `code_gym_session=${set.value}`;
    return { status: res.statusCode, body: res.json() };
  }
  login = (username: string, password: string) => this.call("POST", "/api/login", { username, password });
}

async function adminClient(): Promise<Client> {
  const client = new Client();
  await client.login("admin", INITIAL);
  assert.equal((await client.call("POST", "/api/password", { current: INITIAL, next: PASSWORD })).status, 200);
  return client;
}
async function newUser(admin: Client, username: string) {
  const { body } = await admin.call("POST", "/api/admin/users", { username });
  const client = new Client();
  await client.login(username, body.password);
  await client.call("POST", "/api/password", { current: body.password, next: PASSWORD });
  return client;
}
const idOf = async (admin: Client, username: string): Promise<number> =>
  (await admin.call("GET", "/api/admin/users")).body.find((u: { username: string }) => u.username === username).id;

test("로그인하지 않으면 아무것도 볼 수 없다", async () => {
  const client = new Client();
  for (const url of ["/api/me", "/api/catalog", "/api/dashboard", "/api/admin/users"]) assert.equal((await client.call("GET", url)).status, 401);
  assert.equal((await client.call("POST", "/api/run", { lang: "python", code: "1" })).status, 401);
  assert.equal(requests.length, 0);
});

test("첫 관리자 비밀번호를 정하지 않으면 계정을 만들지 않는다", async () => {
  const empty = openDb(":memory:");
  for (const weak of ["", "admin"]) await assert.rejects(ensureAdmin(empty, weak), /ADMIN_INITIAL_PASSWORD/);
  assert.equal((empty.prepare("SELECT COUNT(*) AS count FROM users").get() as { count: number }).count, 0);
  assert.equal(await ensureAdmin(db, ""), false); // 계정이 이미 있으면 필요 없다
});

test("첫 비밀번호를 바꾸기 전에는 코드를 실행할 수 없다", async () => {
  const client = new Client();
  assert.equal((await client.login("admin", INITIAL)).body.mustChange, true);
  const blocked = await client.call("POST", "/api/run", { lang: "python", code: "1" });
  assert.deepEqual([blocked.status, blocked.body.code], [403, "must_change"]);
  assert.equal((await client.call("GET", "/api/admin/users")).status, 403);

  assert.equal((await client.call("POST", "/api/password", { current: "wrong", next: PASSWORD })).status, 400);
  assert.equal((await client.call("POST", "/api/password", { current: INITIAL, next: "short" })).status, 400);
  assert.equal((await client.call("POST", "/api/password", { current: INITIAL, next: "my-admin-pass" })).status, 400);
  assert.equal((await client.call("POST", "/api/password", { current: INITIAL, next: PASSWORD })).status, 200);
  assert.equal((await client.call("POST", "/api/run", { lang: "python", code: "1" })).status, 200);
});

test("코드 정리는 결과 코드만 돌려주고, 문법이 깨졌으면 알려준다", async () => {
  const admin = await adminClient();
  runner = printing(["x = 1\n"]);
  const ok = await admin.call("POST", "/api/format", { lang: "python", code: "x=1" });
  assert.deepEqual([ok.status, ok.body], [200, { code: "x = 1\n" }]);
  assert.equal(requests.at(-1)!.lang, "format-python");

  runner = async () => ({ compile: { ok: true, output: "" }, cases: [{ status: "error", exitCode: 1, stdout: "", stderr: "x", timeMs: 1 }], artifacts: [] });
  assert.equal((await admin.call("POST", "/api/format", { lang: "python", code: "x=(" })).status, 422);
  assert.equal((await admin.call("POST", "/api/format", { lang: "python", code: " " })).status, 400);
});

test("비밀번호를 바꾸면 다른 기기는 로그아웃된다", async () => {
  const admin = await adminClient();
  const other = new Client();
  await other.login("admin", PASSWORD);
  await admin.call("POST", "/api/password", { current: PASSWORD, next: "another-pass-2" });
  assert.equal((await other.call("GET", "/api/me")).status, 401);
  assert.equal((await admin.call("GET", "/api/me")).status, 200);
});

test("계속 틀리면 맞는 비밀번호도 잠시 막는다", async () => {
  const client = new Client();
  for (let i = 0; i < 5; i++) assert.equal((await client.login("admin", "nope")).status, 401);
  assert.equal((await client.login("admin", INITIAL)).status, 429);
});

test("다른 사이트에서 보낸 요청은 거절한다", async () => {
  const admin = await adminClient();
  assert.equal((await admin.call("POST", "/api/logout", {}, { origin: "https://evil.example", host: "gym.example" })).status, 403);
  assert.equal((await admin.call("POST", "/api/run", { lang: "go", code: "x" }, { origin: "https://gym.example", host: "gym.example" })).status, 200);
});

test("관리자는 사용자를 추가하고, 초기화하고, 중지하고, 삭제한다", async () => {
  const admin = await adminClient();
  const user = await newUser(admin, "friend");
  assert.equal((await user.call("GET", "/api/admin/users")).status, 403);
  assert.equal((await admin.call("POST", "/api/admin/users", { username: "FRIEND" })).status, 409);
  assert.equal((await admin.call("POST", "/api/admin/users", { username: "a b" })).status, 400);

  const id = await idOf(admin, "friend");
  const { body: reset } = await admin.call("POST", `/api/admin/users/${id}/reset`);
  assert.equal((await user.call("GET", "/api/me")).status, 401);
  assert.equal((await user.login("friend", PASSWORD)).status, 401);
  assert.equal((await user.login("friend", reset.password)).body.mustChange, true);

  await admin.call("POST", `/api/admin/users/${id}/disabled`, { disabled: true });
  assert.equal((await user.call("GET", "/api/me")).status, 401);
  assert.equal((await user.login("friend", reset.password)).status, 401);
  await admin.call("POST", `/api/admin/users/${id}/disabled`, { disabled: false });
  assert.equal((await user.login("friend", reset.password)).status, 200);

  assert.equal((await admin.call("DELETE", `/api/admin/users/${id}`)).status, 200);
  assert.equal((await user.call("GET", "/api/me")).status, 401);
});

test("마지막 관리자는 중지하거나 삭제할 수 없다", async () => {
  const admin = await adminClient();
  const id = await idOf(admin, "admin");
  assert.equal((await admin.call("POST", `/api/admin/users/${id}/disabled`, { disabled: true })).status, 400);
  assert.equal((await admin.call("DELETE", `/api/admin/users/${id}`)).status, 400);
});

const blankProblem = content.topics.flatMap((t) => t.problems).find((p) => p.type === "blank" && p.langs.length === 1)!;
const algorithm = content.problem("binary-search/find")!;
const quiz = content.topics.flatMap((t) => t.problems).find((p) => p.type === "quiz")!;
const open = async (client: Client, problemId: string, lang: string, mode?: string) =>
  (await client.call("POST", "/api/attempts", { problemId, lang, mode })).body;

test("빈칸 문제: 틀리면 정답을 주지 않고, 맞히면 해설과 함께 끝난다", async () => {
  const client = await adminClient();
  const lang = blankProblem.langs[0]!;
  const { attempt, problem } = await open(client, blankProblem.id, lang);
  const { answers } = blankCode(blankProblem.sources[lang]!);
  assert.equal(problem.blankCount, answers.length);
  assert.ok(!("answer" in problem) && !("explain" in problem) && !JSON.stringify(problem).includes("sources"));

  assert.equal((await client.call("POST", `/api/attempts/${attempt.id}/submit`, { blanks: [] })).status, 400);
  const wrong = await client.call("POST", `/api/attempts/${attempt.id}/submit`, { blanks: answers });
  assert.deepEqual([wrong.body.result.passed, wrong.body.solution], [false, null]);
  assert.equal(requests[0]!.code.split(blankProblem.suffix || "\0")[0]!.trim(), answerCode(blankProblem.sources[lang]!).trim());

  runner = printing(blankProblem.tests.map((t) => t.expected));
  const right = await client.call("POST", `/api/attempts/${attempt.id}/submit`, { blanks: answers });
  assert.equal(right.body.result.passed, true);
  assert.equal(right.body.solution.explain, blankProblem.explain);
  assert.equal((await client.call("POST", `/api/attempts/${attempt.id}/submit`, { blanks: answers })).status, 409);

  // 한 번 틀렸으므로 0.5점, 복습 목록에 들어간다
  assert.equal((db.prepare("SELECT score FROM attempts WHERE id = ?").get(attempt.id) as { score: number }).score, 0.5);
  assert.equal((db.prepare("SELECT COUNT(*) AS n FROM reviews").get() as { n: number }).n, 1);
  const { body: dash } = await client.call("GET", "/api/dashboard");
  assert.deepEqual(dash.accuracy, [{ lang, total: 1, clean: 0 }]);
  assert.equal(dash.reviews.length, 0);
  assert.equal(dash.activity.at(-1).count, 1);
  assert.equal(dash.activity.length, 28);
});

test("알고리즘: 빈칸과 직접 쓰기는 따로 저장되고, 직접 쓰기 코드에 정답이 없다", async () => {
  const client = await adminClient();
  const blank = await open(client, algorithm.id, "java", "blank");
  const write = await open(client, algorithm.id, "java", "write");
  assert.notEqual(blank.attempt.id, write.attempt.id);
  assert.ok(blank.problem.blankCount > 0);
  assert.equal(write.problem.blankCount, 0);
  assert.ok(write.problem.code.includes("여기에 작성하세요") && !write.problem.code.includes("solve"));
  assert.ok(!write.problem.code.includes("mid"));

  await client.call("PUT", `/api/attempts/${write.attempt.id}/draft`, { code: "내 코드" });
  assert.equal((await open(client, algorithm.id, "java", "write")).attempt.draft.code, "내 코드");
  const { body } = await client.call("GET", "/api/dashboard");
  assert.deepEqual([body.resume.problemId, body.resume.mode], [algorithm.id, "write"]);
});

test("힌트를 보면 남고, 정답을 보면 못 맞힌 것으로 끝난다", async () => {
  const client = await adminClient();
  const { attempt } = await open(client, algorithm.id, "go", "blank");
  assert.equal((await client.call("POST", `/api/attempts/${attempt.id}/hint`)).body.hints.length, 1);
  assert.equal((await open(client, algorithm.id, "go", "blank")).attempt.hints.length, 1);
  const { body } = await client.call("POST", `/api/attempts/${attempt.id}/answer`);
  assert.ok(body.code && body.blanks.length > 0);
  const row = db.prepare("SELECT solved, score FROM attempts WHERE id = ?").get(attempt.id);
  assert.deepEqual({ ...(row as object) }, { solved: 0, score: 1 });
});

test("객관식은 코드를 실행하지 않고 채점한다", async () => {
  const client = await adminClient();
  const { attempt } = await open(client, quiz.id, quiz.langs[0]!);
  assert.equal((await client.call("POST", `/api/attempts/${attempt.id}/submit`, { choice: quiz.answer })).body.result.passed, true);
  assert.equal(requests.length, 0);
});

test("실행 서비스가 죽어 있으면 오답으로 세지 않는다", async () => {
  const client = await adminClient();
  const { attempt } = await open(client, algorithm.id, "python", "write");
  runner = async () => {
    throw new RunnerError("코드 실행 서비스에 연결할 수 없습니다");
  };
  assert.equal((await client.call("POST", `/api/attempts/${attempt.id}/submit`, { code: "x" })).status, 503);
  assert.equal((await open(client, algorithm.id, "python", "write")).attempt.wrongCount, 0);
  assert.equal((await client.call("POST", "/api/run", { lang: "python", code: "x" })).status, 503);
});

test("하루 넘게 방치한 문제: 틀린 채면 못 맞힌 것으로, 손대지 않았으면 지운다", async () => {
  const client = await adminClient();
  const failed = await open(client, algorithm.id, "python", "write");
  await client.call("POST", `/api/attempts/${failed.attempt.id}/submit`, { code: "x" });
  const untouched = await open(client, algorithm.id, "go", "write");
  db.prepare("UPDATE attempts SET updated_at = ?").run(Date.now() - DAY_MS - 1);
  await client.call("GET", "/api/dashboard");
  assert.equal((db.prepare("SELECT score FROM attempts WHERE id = ?").get(failed.attempt.id) as { score: number }).score, 1);
  assert.equal(db.prepare("SELECT 1 FROM attempts WHERE id = ?").get(untouched.attempt.id), undefined);
});

test("남의 풀이 기록에는 손댈 수 없다", async () => {
  const admin = await adminClient();
  const user = await newUser(admin, "friend");
  const { attempt } = await open(admin, algorithm.id, "go", "blank");
  for (const path of ["hint", "answer", "submit"]) assert.equal((await user.call("POST", `/api/attempts/${attempt.id}/${path}`, {})).status, 404);
  assert.equal((await user.call("PUT", `/api/attempts/${attempt.id}/draft`, { code: "x" })).status, 404);
});

test("하루 실행 횟수를 넘기면 막고, 한 사람은 한 번에 하나만 실행한다", async () => {
  const client = await adminClient();
  let release = () => {};
  runner = () => new Promise((resolve) => (release = () => resolve({ compile: { ok: true, output: "" }, cases: [], artifacts: [] })));
  const first = client.call("POST", "/api/run", { lang: "go", code: "x" });
  while (requests.length === 0) await new Promise((r) => setImmediate(r));
  assert.equal((await client.call("POST", "/api/run", { lang: "go", code: "x" })).status, 429);
  release();
  assert.equal((await first).status, 200);

  db.prepare("UPDATE runs SET count = ? WHERE day = ?").run(learning.maxRunsPerDay, dayKey(Date.now(), learning.timezone));
  assert.equal((await client.call("POST", "/api/run", { lang: "go", code: "x" })).status, 429);
});

test("속성: 언어, 알고리즘, AI 모두 요약과 문제가 있다", async () => {
  const client = await adminClient();
  for (const target of ["kotlin", "java", "go", "python", "typescript", "javascript", "c", "cpp", "algorithm", "ai-data"]) {
    assert.ok((await client.call("GET", `/api/quick/${target}`)).body.summary.length > 100, target);
    const { body } = await client.call("POST", "/api/quick", { target, lang: "go", exclude: [] });
    assert.ok(body.length > 0 && body.length <= 5, target);
    const more = await client.call("POST", "/api/quick", { target, lang: "go", exclude: body.map((p: { problemId: string }) => p.problemId) });
    assert.ok(more.body.every((p: { problemId: string }) => !body.some((q: { problemId: string }) => q.problemId === p.problemId)));
  }
  assert.equal((await client.call("GET", "/api/quick/..%2fcurriculum")).body.summary, "");
});

test("자유 스크립트를 만들고 고치고 지우며, 남의 것은 볼 수 없다", async () => {
  const admin = await adminClient();
  const other = await newUser(admin, "friend");
  const made = await admin.call("POST", "/api/scripts", { name: " 정렬 연습 ", lang: "java", code: "class A {}" });
  assert.equal(made.status, 200);
  assert.equal(made.body.name, "정렬 연습");
  const url = `/api/scripts/${made.body.id}`;

  assert.equal((await admin.call("PUT", url, { code: "class B {}" })).status, 200);
  assert.equal((await admin.call("PUT", url, { name: "새 이름" })).status, 200);
  assert.deepEqual((await admin.call("GET", url)).body, { id: made.body.id, name: "새 이름", lang: "java", code: "class B {}" });
  assert.deepEqual((await admin.call("GET", "/api/scripts")).body, [{ id: made.body.id, name: "새 이름", lang: "java" }]);

  assert.deepEqual((await other.call("GET", "/api/scripts")).body, []);
  assert.equal((await other.call("GET", url)).status, 404);
  assert.equal((await other.call("PUT", url, { code: "x" })).status, 404);
  assert.equal((await other.call("DELETE", url)).status, 404);
  assert.equal((await new Client().call("GET", "/api/scripts")).status, 401);

  for (const bad of [{ name: "  " }, { name: "가".repeat(61) }, { lang: "ruby" }, { code: 1 }]) {
    assert.equal((await admin.call("POST", "/api/scripts", { name: "a", lang: "java", code: "", ...bad })).status, 400);
  }
  assert.equal((await admin.call("POST", "/api/scripts", { name: "a", lang: "java", code: "x".repeat(100_001) })).status, 413);

  assert.equal((await admin.call("DELETE", url)).status, 200);
  assert.deepEqual((await admin.call("GET", "/api/scripts")).body, []);
});

test("자유 입력 코드는 사람, 문제, 언어마다 따로 저장된다", async () => {
  const admin = await adminClient();
  const other = await newUser(admin, "friend");
  const { body: topic } = await admin.call("GET", "/api/topics/variables");
  const problem = topic.problems.find((p: { langs: string[] }) => p.langs.includes("kotlin"));
  const url = `/api/free?problem=${encodeURIComponent(problem.id)}&lang=kotlin`;

  assert.deepEqual((await admin.call("GET", url)).body, { code: null });
  assert.equal((await admin.call("PUT", url, { code: "fun main() {}" })).status, 200);
  assert.equal((await admin.call("PUT", url, { code: "" })).status, 200);
  assert.deepEqual((await admin.call("GET", url)).body, { code: "" });
  assert.deepEqual((await other.call("GET", url)).body, { code: null });

  assert.equal((await admin.call("GET", "/api/free?problem=none&lang=kotlin")).status, 404);
  assert.equal((await admin.call("PUT", url.replace("lang=kotlin", "lang=ruby"), { code: "x" })).status, 400);
  assert.equal((await admin.call("PUT", url, { code: "x".repeat(100_001) })).status, 413);
  assert.equal((await new Client().call("GET", url)).status, 401);
});

test("언어 순서는 사람마다 저장된다", async () => {
  const admin = await adminClient();
  const other = await newUser(admin, "friend");
  const order = ["python", "java", "kotlin", "go", "typescript", "javascript", "c", "cpp"];
  const saved = async (client: Client) => (await client.call("GET", "/api/me")).body.langOrder;

  assert.equal(await saved(admin), null);
  assert.equal((await admin.call("PUT", "/api/settings", { langOrder: order })).status, 200);
  assert.deepEqual(await saved(admin), order);
  assert.equal((await admin.call("PUT", "/api/settings", { langOrder: [...order].reverse() })).status, 200);
  assert.deepEqual(await saved(admin), [...order].reverse());
  assert.equal(await saved(other), null);

  for (const bad of [undefined, "java", [], ["java", "java"], ["ruby"], [1]]) {
    assert.equal((await admin.call("PUT", "/api/settings", { langOrder: bad })).status, 400);
  }
  assert.equal((await new Client().call("PUT", "/api/settings", { langOrder: order })).status, 401);
});

test("추천 코드의 기본 단계는 언어 순서와 따로 저장된다", async () => {
  const admin = await adminClient();
  const other = await newUser(admin, "friend");
  const me = async (client: Client) => (await client.call("GET", "/api/me")).body;
  assert.equal((await me(admin)).guideLevel, "all");
  assert.equal((await admin.call("PUT", "/api/settings", { guideLevel: "line" })).status, 200);
  assert.deepEqual([(await me(admin)).guideLevel, (await me(admin)).langOrder], ["line", null]);
  await admin.call("PUT", "/api/settings", { langOrder: ["go", "java"] });
  assert.deepEqual([(await me(admin)).guideLevel, (await me(admin)).langOrder], ["line", ["go", "java"]]);
  await admin.call("PUT", "/api/settings", { guideLevel: "off" });
  assert.deepEqual([(await me(admin)).guideLevel, (await me(admin)).langOrder], ["off", ["go", "java"]]);
  assert.equal((await me(other)).guideLevel, "all");
  for (const bad of ["full", 1, null, ["all"]]) assert.equal((await admin.call("PUT", "/api/settings", { guideLevel: bad })).status, 400);
});

test("코드 글자 크기는 사람마다 저장된다", async () => {
  const admin = await adminClient();
  const other = await newUser(admin, "friend");
  const size = async (client: Client) => (await client.call("GET", "/api/me")).body.codeSize;
  assert.equal(await size(admin), 13);
  await admin.call("PUT", "/api/settings", { guideLevel: "line" });
  assert.equal(await size(admin), 13);
  assert.equal((await admin.call("PUT", "/api/settings", { codeSize: 18 })).status, 200);
  assert.deepEqual([await size(admin), await size(other)], [18, 13]);
  for (const bad of [9, 29, 14.5, "16", null]) assert.equal((await admin.call("PUT", "/api/settings", { codeSize: bad })).status, 400);
  // 하나라도 잘못되면 아무것도 바꾸지 않는다
  assert.equal((await admin.call("PUT", "/api/settings", { codeSize: 20, guideLevel: "bad" })).status, 400);
  assert.equal(await size(admin), 18);
});

test("메뉴의 문제를 기초부터 고급까지 차례로 준다", async () => {
  const admin = await adminClient();
  const course = async (topic: string, lang: string) => (await admin.call("GET", `/api/course?topic=${topic}&lang=${lang}`)).body as { id: string; level: string }[];
  const python = await course("variables", "python");
  assert.match(python[0]!.id, /^variables\/python\//);
  assert.match(python.at(-1)!.id, /^python-/);
  const levels = python.map((p) => ["basic", "intermediate", "advanced"].indexOf(p.level));
  assert.deepEqual(levels, [...levels].sort());
  assert.ok(python.every((p) => p.id.split("/")[1] === "python"));
  assert.equal((await course("dp", "go"))[0]!.level, "basic");
  assert.equal((await admin.call("GET", "/api/course?topic=none&lang=go")).status, 404);
});

test("추천 코드를 보고 맞히면 힌트를 본 것과 같게 센다", async () => {
  const admin = await adminClient();
  const other = await newUser(admin, "friend");
  const { body: topic } = await admin.call("GET", "/api/topics/binary-search");
  const { id } = topic.problems[0];
  const guide = await admin.call("GET", `/api/guide?problem=${encodeURIComponent(id)}&lang=python`);
  assert.equal(guide.status, 200);
  assert.ok(guide.body.codes.length >= 1);
  for (const code of guide.body.codes) assert.doesNotMatch(code, /<solve>|<end>|[⟦⟧]/);
  assert.equal((await admin.call("GET", "/api/guide?problem=none&lang=python")).status, 404);

  const { attempt } = await open(admin, id, "python", "write");
  assert.equal((await other.call("POST", `/api/attempts/${attempt.id}/assist`)).status, 404);
  assert.equal((await admin.call("POST", `/api/attempts/${attempt.id}/assist`)).status, 200);
  const graded = await admin.call("POST", `/api/attempts/${attempt.id}/submit`, { code: guide.body.codes[0] });
  assert.equal(graded.status, 200);
});
