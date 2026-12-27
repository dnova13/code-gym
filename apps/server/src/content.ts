import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "yaml";
import { ROOT } from "./config.ts";

export const LANGS = ["kotlin", "java", "go", "python", "typescript", "javascript", "c", "cpp"] as const;
export const EXT: Record<string, string> = {
  kotlin: "kt",
  java: "java",
  go: "go",
  python: "py",
  typescript: "ts",
  javascript: "js",
  c: "c",
  cpp: "cpp",
  "python-ai": "py",
};
export type Menu = "syntax" | "algorithm" | "ai-data";
export type Level = "basic" | "intermediate" | "advanced";
export type ProblemType = "blank" | "write" | "translate" | "fix" | "quiz";

export interface Test {
  stdin: string;
  expected: string;
}
interface PatternRule {
  pattern: string;
  message: string;
}

export interface Problem {
  id: string;
  topicId: string;
  type: ProblemType;
  title: string;
  prompt: string;
  hints: string[];
  explain: string;
  /** 문법과 AI는 언어 하나, 알고리즘은 8개 */
  langs: string[];
  /** 언어별 원본 코드. ⟦정답⟧은 빈칸, <solve>…<end> 사이는 직접 쓰는 부분 */
  sources: Record<string, string>;
  /** 언어별 다른 풀이. 추천 코드에 쓴다 */
  others: Record<string, string[]>;
  buggy?: string;
  from?: { lang: string; code: string };
  suffix: string;
  tests: Test[];
  compare: "exact" | "float";
  timeLimitMs?: number;
  requires: PatternRule[];
  forbids: PatternRule[];
  choices?: string[];
  answer?: number;
}

export interface Topic {
  id: string;
  title: string;
  menu: Menu;
  level: Level;
  core: boolean;
  langs: string[];
  /** 아직 내용이 없는 주제는 false */
  ready: boolean;
  guide: string;
  compare: { lang: string; code: string }[];
  problems: Problem[];
}

const BLANK = /⟦([\s\S]*?)⟧/g;

/** 정답 코드: 표시만 지운다 */
export function answerCode(source: string): string {
  return source
    .replace(BLANK, "$1")
    .split("\n")
    .filter((line) => !/<solve>|<end>/.test(line))
    .join("\n");
}

/** 빈칸 코드: ⟦1⟧, ⟦2⟧ … 자리만 남긴다 */
export function blankCode(source: string): { code: string; answers: string[] } {
  const answers: string[] = [];
  const code = source
    .split("\n")
    .filter((line) => !/<solve>|<end>/.test(line))
    .join("\n")
    .replace(BLANK, (_, answer: string) => `⟦${answers.push(answer)}⟧`);
  return { code, answers };
}

/** 직접 쓰기 코드: <solve>…<end>를 비우고, <solve> 뒤에 적은 임시 코드를 넣는다 */
export function starterCode(source: string): string {
  const out: string[] = [];
  let skipping = false;
  for (const line of source.replace(BLANK, "$1").split("\n")) {
    const start = line.match(/^(\s*)(\/\/|#)\s*<solve>\s*(.*)$/);
    if (start) {
      if (!skipping) out.push(`${start[1]}${start[2]} 여기에 작성하세요${start[3] ? ". 바로 아래 임시 코드는 지우세요" : ""}`);
      if (start[3]) out.push(start[1] + start[3]);
      skipping = true;
    } else if (/<end>/.test(line)) skipping = false;
    else if (!skipping) out.push(line);
  }
  return out.join("\n");
}

/** <solve>…<end> 자리를 다른 풀이로 바꾼 코드 */
function replaceSolve(source: string, body: string): string {
  return source.replace(/^.*<solve>[\s\S]*?<end>.*$/m, () => body.trimEnd());
}

export function fillBlanks(code: string, blanks: string[]): string {
  return code.replace(/⟦(\d+)⟧/g, (_, n: string) => blanks[Number(n) - 1] ?? "");
}

type RawProblem = Partial<Omit<Problem, "id" | "tests">> & {
  id: string | number;
  code?: string;
  expected?: string;
  tests?: Test[];
};

const CONTENT = path.join(ROOT, "content");
const read = (...parts: string[]) => readFileSync(path.join(...parts), "utf8");

function toProblem(raw: RawProblem, id: string, topicId: string, langs: string[], sources: Record<string, string>, others: Record<string, string[]> = {}): Problem {
  return {
    id,
    topicId,
    type: raw.type ?? "write",
    title: raw.title ?? id,
    prompt: raw.prompt ?? "",
    hints: raw.hints ?? [],
    explain: raw.explain ?? "",
    langs,
    sources,
    others,
    buggy: raw.buggy,
    from: raw.from,
    suffix: raw.suffix ?? "",
    tests: raw.tests ?? (raw.expected === undefined ? [] : [{ stdin: "", expected: raw.expected }]),
    compare: raw.compare ?? "exact",
    timeLimitMs: raw.timeLimitMs,
    requires: raw.requires ?? [],
    forbids: raw.forbids ?? [],
    choices: raw.choices,
    answer: raw.answer,
  };
}

async function loadProblems(dir: string, topicId: string, menu: Menu): Promise<Problem[]> {
  if (menu !== "algorithm") {
    const folder = path.join(dir, "problems");
    if (!existsSync(folder)) return [];
    const order = [...LANGS, "python-ai"] as string[];
    return readdirSync(folder)
      .filter((file) => file.endsWith(".yaml"))
      .map((file) => file.slice(0, -5))
      .sort((a, b) => order.indexOf(a) - order.indexOf(b))
      .flatMap((lang) =>
        (parse(read(folder, `${lang}.yaml`)) as RawProblem[]).map((raw) =>
          toProblem(raw, `${topicId}/${lang}/${raw.id}`, topicId, [lang], { [lang]: raw.code ?? "" }),
        ),
      );
  }
  const file = path.join(dir, "problems.yaml");
  if (!existsSync(file)) return [];
  const { tests } = (await import(pathToFileURL(path.join(dir, "tests.mjs")).href)) as { tests: Record<string, () => Test[]> };
  return (parse(readFileSync(file, "utf8")) as RawProblem[]).map((raw) => {
    const sources = Object.fromEntries(LANGS.map((lang) => [lang, read(dir, "solutions", `${raw.id}.${EXT[lang]}`)]));
    // 다른 풀이는 <solve>…<end> 자리에 들어갈 부분만 `문제.2.확장자`에 적는다
    const others = Object.fromEntries(
      LANGS.map((lang) => {
        const file = path.join(dir, "solutions", `${raw.id}.2.${EXT[lang]}`);
        return [lang, existsSync(file) ? [replaceSolve(sources[lang]!, readFileSync(file, "utf8"))] : []];
      }),
    );
    return toProblem({ ...raw, tests: tests[raw.id]!() }, `${topicId}/${raw.id}`, topicId, [...LANGS], sources, others);
  });
}

export interface Content {
  topics: Topic[];
  topic: (id: string) => Topic | undefined;
  problem: (id: string) => Problem | undefined;
  quickSummary: (target: string) => string;
}

export async function loadContent(): Promise<Content> {
  type Entry = { id: string; title: string; core?: boolean; langs?: string[] };
  const curriculum = parse(read(CONTENT, "curriculum.yaml")) as Record<Menu, Record<Level, Entry[]>>;
  const topics: Topic[] = [];
  for (const menu of ["syntax", "algorithm", "ai-data"] as const) {
    for (const level of ["basic", "intermediate", "advanced"] as const) {
      for (const entry of curriculum[menu][level]) {
        const dir = path.join(CONTENT, menu, level, entry.id);
        const ready = existsSync(path.join(dir, "guide.md"));
        const langs = entry.langs ?? (menu === "ai-data" ? ["python-ai"] : [...LANGS]);
        topics.push({
          ...entry,
          menu,
          level,
          core: entry.core ?? false,
          langs,
          ready,
          guide: ready ? read(dir, "guide.md") : "",
          compare: langs
            .map((lang) => ({ lang, file: path.join(dir, "compare", `${lang}.${EXT[lang]}`) }))
            .filter(({ file }) => existsSync(file))
            .map(({ lang, file }) => ({ lang, code: readFileSync(file, "utf8") })),
          problems: ready ? await loadProblems(dir, entry.id, menu) : [],
        });
      }
    }
  }
  const byTopic = new Map(topics.map((t) => [t.id, t]));
  const problems = topics.flatMap((t) => t.problems);
  const byProblem = new Map(problems.map((p) => [p.id, p]));
  if (byTopic.size !== topics.length) throw new Error("주제 id가 겹칩니다");
  if (byProblem.size !== problems.length) throw new Error("문제 id가 겹칩니다");
  return {
    topics,
    topic: (id) => byTopic.get(id),
    problem: (id) => byProblem.get(id),
    quickSummary: (target) => {
      const file = path.join(CONTENT, "quick", `${target}.md`);
      return /^[a-z-]+$/.test(target) && existsSync(file) ? readFileSync(file, "utf8") : "";
    },
  };
}
