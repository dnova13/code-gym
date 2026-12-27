import assert from "node:assert/strict";
import { test } from "node:test";
import { firstWord, suggest } from "../../web/src/guide.ts";
import { answerCode, loadContent } from "../src/content.ts";

const ANSWER = `import sys


def count_divisors(x: int) -> int:
    count = 0
    d = 1
    while d * d < x:
        if x % d == 0:
            count += 2
        d += 1
    return count + (d * d == x)  # 참은 1로 더해진다


print(count_divisors(int(sys.stdin.read())))
`;
const HEAD = "import sys\n\n\ndef count_divisors(x: int) -> int:\n";
const TAIL = "\n    return -1\n\n\nprint(count_divisors(int(sys.stdin.read())))\n";
/** 커서 자리를 |로 적는다 */
const at = (codes: string[], text: string, lang = "python") => suggest(codes, lang, text.replace("|", ""), text.indexOf("|"));
const inBody = (body: string, codes = [ANSWER]) => at(codes, HEAD + body + TAIL);

test("일부를 치면 이어질 코드를 끝까지 보여준다", () => {
  assert.deepEqual(inBody("    count = 0\n    d = 1\n    while d *|"), {
    inline: " d < x:",
    tail: "",
    next: ["        if x % d == 0:", "            count += 2", "        d += 1", "    return count + (d * d == x)"],
    indent: null,
  });
});

test("빈 줄에서는 다음 줄을, 다 친 줄에서는 그 아래를 보여준다", () => {
  assert.equal(inBody("    |")!.inline, "count = 0");
  assert.equal(inBody("    count = 0|")!.inline, "");
  assert.equal(inBody("    count = 0|")!.next[0], "    d = 1");
  assert.deepEqual([inBody("    count = 0\n    d = 1\n    while d*d<x:\n        if x%d==0:\n            count += 2\n            |")!].map((s) => [s.indent, s.inline]), [["        ", "d += 1"]]);
  assert.equal(at([ANSWER], "|")!.inline, "import sys");
});

test("띄어쓰기가 달라도 따라가고, 답과 다르면 사라진다", () => {
  assert.equal(inBody("    count=0\n    d=1\n    while d*d<|")!.inline, " x:");
  assert.equal(inBody("    count = 0\n    print('확인')\n    d |")!.inline, "= 1");
  assert.equal(inBody("    total = sum(range(|"), null);
  assert.equal(inBody("    # 주석 co|"), null);
  assert.equal(at([ANSWER], ANSWER.replace("count = 0", "co|unt = 0")), null);
});

test("사용자가 지은 이름으로 추천한다", () => {
  assert.equal(inBody("    cnt |")!.inline, "= 0");
  assert.equal(inBody("    cnt = 0\n    d = 1\n    while d * d < x:\n        if x % d == 0:\n            cn|")!.inline, "t += 2");
  const more = inBody("    cnt = 0\n    i = 1\n    while i * i < x:\n        if |")!;
  assert.equal(more.inline, "x % i == 0:");
  assert.deepEqual(more.next, ["            cnt += 2", "        i += 1", "    return cnt + (i * i == x)"]);
});

test("줄 순서를 바꿔 써도 빠진 줄부터 이어서 추천한다", () => {
  assert.equal(inBody("    d = 1\n    |")!.inline, "count = 0");
  assert.equal(inBody("    d = 1\n    count = 0\n    |")!.inline, "while d * d < x:");
  assert.ok(!inBody("    d = 1\n    count = 0\n    |")!.next.includes("    d = 1"));
});

test("풀이가 여러 개면 쓰는 코드와 가까운 쪽을 고른다", () => {
  const other = ANSWER.replace(/ {4}count = 0[\s\S]*x\) .*\n/, "    return sum(1 for d in range(1, x + 1) if x % d == 0)\n");
  assert.notEqual(other, ANSWER);
  assert.equal(inBody("    |", [ANSWER, other])!.inline, "count = 0");
  assert.equal(inBody("    return s|", [ANSWER, other])!.inline, "um(1 for d in range(1, x + 1) if x % d == 0)");
  assert.equal(inBody("    count = 0\n    d|", [ANSWER, other])!.inline, " = 1");
});

test("자동으로 닫힌 괄호와 이미 있는 닫는 괄호는 다시 쓰지 않는다", () => {
  const java = "class A {\n    static int f(int n) {\n        int s = 0;\n        while (s * s < n) {\n            s++;\n        }\n        return s;\n    }\n}\n";
  const body = (text: string) => at([java], `class A {\n    static int f(int n) {\n${text}\n        return -1;\n    }\n}\n`, "java");
  const paren = body("        int s = 0;\n        while (|)")!;
  assert.deepEqual([paren.inline, paren.tail], ["s * s < n", " {"]);
  assert.deepEqual(body("        int s = 0;\n        while (s * s < n) {\n            |\n        }")!.next, []);
  assert.deepEqual(body("        int s = 0;\n        |")!.next, ["            s++;", "        }", "        return s;"]);
});

test("첫 단어만 떼어 낸다", () => {
  assert.equal(firstWord(" d < x:"), " d");
  assert.equal(firstWord("+= 2"), "+=");
  assert.equal(firstWord(""), "");
});

test("추천만 따라가면 모든 문제의 답이 그대로 완성된다", async () => {
  const content = await loadContent();
  let checked = 0;
  for (const problem of content.topics.flatMap((t) => t.problems)) {
    if (problem.type === "quiz") continue;
    for (const lang of problem.langs) {
      for (const answer of [problem.sources[lang]!, ...(problem.others[lang] ?? [])].map(answerCode)) {
        let doc = "";
        for (let i = 0; i < 400; i++) {
          const s = suggest([answer], lang, doc, doc.length);
          if (!s) break;
          doc += s.inline ? (s.indent ?? "") + s.inline : `\n${s.next[0]}`;
        }
        // 추천에는 주석과 빈 줄이 없으므로, 답의 각 줄이 추천한 줄로 시작하는지 차례로 본다
        const made = doc.split("\n");
        const left = answer.split("\n").filter((line) => !made[0] || !line.startsWith(made[0]) || !made.shift());
        assert.deepEqual(made, [], `${problem.id}/${lang}: 답에 없는 줄을 추천했습니다`);
        const missed = left.map((l) => l.trim()).filter((l) => l && !l.startsWith(lang.startsWith("python") ? "#" : "//"));
        assert.deepEqual(missed, [], `${problem.id}/${lang}: 빠뜨린 줄이 있습니다`);
        checked++;
      }
    }
  }
  assert.ok(checked > 500);
});
