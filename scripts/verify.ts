/**
 * 설명과 문제에 나오는 코드를 모두 실행해서 확인한다.
 *   npm run verify                 전부
 *   npm run verify -- heap         id에 heap이 들어간 것만
 *   npm run verify -- --show heap  비교 코드의 출력도 보여준다
 */
import { answerCode, blankCode, fillBlanks, loadContent, starterCode } from "../apps/server/src/content.ts";
import { gradeCode } from "../apps/server/src/grade.ts";
import { execute } from "../apps/runner/src/execute.ts";

const args = process.argv.slice(2);
const show = args.includes("--show");
const filters = args.filter((a) => !a.startsWith("--"));
const CONCURRENCY = Number(process.env.VERIFY_CONCURRENCY ?? 4);

const FENCE_LANG: Record<string, string> = { python: "python", "python-ai": "python-ai" };
const content = await loadContent();
const jobs: { name: string; run: () => Promise<string | null> }[] = [];
const add = (name: string, run: () => Promise<string | null>) => {
  if (filters.length === 0 || filters.some((f) => name.includes(f))) jobs.push({ name, run });
};

const runs = (name: string, lang: string, code: string) =>
  add(name, async () => {
    const r = await execute({ lang, code, inputs: [""], timeoutMs: 40_000 });
    if (!r.compile.ok) return `컴파일 실패\n${r.compile.output}`;
    if (r.compile.output.includes("warning")) return `컴파일 경고\n${r.compile.output}`;
    const c = r.cases[0]!;
    if (show) console.log(`── ${name}\n${c.stdout}${r.artifacts.length ? `[표·그래프 ${r.artifacts.length}개]\n` : ""}`);
    if (c.status !== "ok") return `${c.status}\n${c.stdout}\n${c.stderr}`;
    return c.stderr ? `필요 없는 경고가 나옵니다\n${c.stderr}` : null;
  });

const guideRuns = (name: string, markdown: string) => {
  let i = 0;
  for (const [, lang, code] of markdown.matchAll(/```([\w-]+) run\n([\s\S]*?)```/g)) {
    runs(`${name}/guide#${++i}`, FENCE_LANG[lang!] ?? lang!, code!);
  }
};

for (const topic of content.topics.filter((t) => t.ready)) {
  guideRuns(topic.id, topic.guide);
  for (const { lang, code } of topic.compare) runs(`${topic.id}/compare/${lang}`, lang, code);
  if (topic.compare.length !== topic.langs.length) add(`${topic.id}/compare`, async () => "비교 코드가 빠진 언어가 있습니다");

  for (const p of topic.problems) {
    if (p.type === "quiz") {
      add(p.id, async () => (p.choices?.[p.answer ?? -1] ? null : "정답 번호가 잘못됐습니다"));
      continue;
    }
    for (const lang of p.langs) {
      const source = p.sources[lang]!;
      const algorithm = p.langs.length > 1;
      const name = algorithm ? `${p.id}/${lang}` : p.id;
      add(name, async () => {
        const code = answerCode(source);
        if (p.type === "blank" || algorithm) {
          const blank = blankCode(source);
          if (blank.answers.length === 0) return "빈칸이 없습니다";
          if (fillBlanks(blank.code, blank.answers) !== code) return "빈칸을 채운 코드가 정답과 다릅니다";
        }
        const good = await gradeCode(p, lang, code, execute);
        if (!good.passed) return `모범 답안이 틀립니다\n${JSON.stringify({ ...good, artifacts: undefined }, null, 1).slice(0, 1800)}`;
        const noise = good.cases.find((c) => c.stderr);
        if (noise) return `필요 없는 경고가 나옵니다\n${noise.stderr}`;
        if (algorithm && show) console.log(name, good.cases.map((c) => `${c.timeMs}ms`).join(" "));
        return null;
      });
      p.others[lang]?.forEach((other, i) =>
        add(`${name}/other${i + 1}`, async () => {
          const good = await gradeCode(p, lang, answerCode(other), execute);
          if (!good.passed) return `다른 풀이가 틀립니다\n${JSON.stringify({ ...good, artifacts: undefined }, null, 1).slice(0, 1200)}`;
          const noise = good.cases.find((c) => c.stderr);
          return noise ? `필요 없는 경고가 나옵니다\n${noise.stderr}` : null;
        }),
      );
      // 고치기 전 코드나 빈 틀이 그대로 통과하면 문제가 되지 않는다
      const start = p.type === "blank" ? null : (p.buggy ?? starterCode(source));
      if (start) {
        add(`${name}/start`, async () => {
          if (p.type !== "fix" && start === answerCode(source)) return "비워 둔 부분이 없습니다";
          const bad = await gradeCode(p, lang, start, execute);
          return bad.passed ? "고치기 전 코드가 통과합니다" : null;
        });
      }
    }
  }
}
for (const target of ["kotlin", "java", "go", "python", "typescript", "javascript", "c", "cpp", "algorithm", "ai-data"]) {
  const summary = content.quickSummary(target);
  if (summary) guideRuns(`quick/${target}`, summary);
  else add(`quick/${target}`, async () => "한 장 요약이 없습니다");
}

const started = Date.now();
let failed = 0;
const queue = [...jobs];
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    for (let job = queue.shift(); job; job = queue.shift()) {
      const problem = await job.run().catch((e: unknown) => `오류: ${String(e)}`);
      if (problem) {
        failed++;
        console.log(`✗ ${job.name}\n${problem.replace(/^/gm, "    ")}`);
      }
    }
  }),
);
console.log(`${jobs.length}개 중 ${jobs.length - failed}개 통과 (${Math.round((Date.now() - started) / 1000)}초)`);
process.exit(failed ? 1 : 0);
