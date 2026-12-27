import type { Problem, Test } from "./content.ts";
import type { RunResult, Runner } from "./runner.ts";

/** 언어 속도 차이를 감안한 제한 시간 배수. C/C++는 메모리 검사 도구를 켜서 1보다 크다 */
const TIME_FACTOR: Record<string, number> = {
  c: 2,
  cpp: 2,
  go: 1.5,
  java: 2.5,
  kotlin: 2.5,
  javascript: 2.5,
  typescript: 2.5,
  python: 6,
};
const DEFAULT_LIMIT_MS = 10_000;

export interface GradedCase {
  passed: boolean;
  status: string;
  input: string;
  expected: string;
  actual: string;
  stderr: string;
  timeMs: number;
}

export interface GradeResult {
  passed: boolean;
  /** 결과는 맞지만 지정한 문법을 안 쓴 경우 등 */
  messages: string[];
  compileError: string;
  cases: GradedCase[];
  artifacts: RunResult["artifacts"];
}

export function timeLimit(problem: Problem, lang: string): number {
  return problem.timeLimitMs ? Math.round(problem.timeLimitMs * (TIME_FACTOR[lang] ?? 1)) : DEFAULT_LIMIT_MS;
}

/** 주석을 지운다. 문자열 안의 // 나 #는 남긴다 */
export function stripComments(code: string, lang: string): string {
  const python = lang.startsWith("python");
  const token = python
    ? /"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|#[^\n]*/g
    : /"""[\s\S]*?"""|`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|\/\/[^\n]*|\/\*[\s\S]*?\*\//g;
  return code.replace(token, (match) => (/^(#|\/\/|\/\*)/.test(match) ? " " : match));
}

const normalize = (text: string) =>
  text
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n")
    .trim();

export function sameOutput(actual: string, expected: string, mode: Problem["compare"]): boolean {
  const a = normalize(actual);
  const b = normalize(expected);
  if (a === b) return true;
  if (mode !== "float") return false;
  const left = a.split(/\s+/);
  const right = b.split(/\s+/);
  return (
    left.length === right.length &&
    left.every((token, i) => {
      const other = right[i]!;
      if (token === other) return true;
      const [x, y] = [Number(token), Number(other)];
      return Number.isFinite(x) && Number.isFinite(y) && Math.abs(x - y) <= 1e-3 * Math.max(1, Math.abs(y));
    })
  );
}

const clip = (text: string, max = 600) => (text.length > max ? `${text.slice(0, max)}\n… (${text.length}자 중 일부)` : text);

export function checkRules(problem: Problem, code: string, lang: string): string[] {
  const bare = stripComments(code, lang);
  return [
    ...problem.requires.filter((r) => !new RegExp(r.pattern, "m").test(bare)),
    ...problem.forbids.filter((r) => new RegExp(r.pattern, "m").test(bare)),
  ].map((rule) => rule.message);
}

export async function gradeCode(problem: Problem, lang: string, code: string, runner: Runner): Promise<GradeResult> {
  const messages = checkRules(problem, code, lang);
  const tests: Test[] = problem.tests.length > 0 ? problem.tests : [{ stdin: "", expected: "" }];
  const result = await runner({
    lang,
    code: problem.suffix ? `${code}\n${problem.suffix}` : code,
    inputs: tests.map((t) => t.stdin),
    timeoutMs: timeLimit(problem, lang),
  });
  if (!result.compile.ok) {
    return { passed: false, messages, compileError: result.compile.output, cases: [], artifacts: [] };
  }
  const cases = result.cases.map((run, i): GradedCase => {
    const test = tests[i]!;
    return {
      passed: run.status === "ok" && sameOutput(run.stdout, test.expected, problem.compare),
      status: run.status,
      input: clip(test.stdin),
      expected: clip(test.expected),
      actual: clip(run.stdout),
      stderr: clip(run.stderr, 4000),
      timeMs: run.timeMs,
    };
  });
  return {
    passed: messages.length === 0 && cases.length === tests.length && cases.every((c) => c.passed),
    messages,
    compileError: "",
    cases,
    artifacts: result.artifacts,
  };
}
