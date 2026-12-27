export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
    readonly code: string,
  ) {
    super(message);
  }
}

/** 로그인이 풀리거나 비밀번호를 바꿔야 할 때 App이 다시 확인하도록 알린다 */
export const authChanged = new EventTarget();

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`/api${path}`, {
      method,
      headers: body === undefined ? undefined : { "content-type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError(0, "서버에 연결할 수 없습니다", "");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new ApiError(res.status, data.error ?? (res.status >= 500 ? "서버에 연결할 수 없습니다" : "요청에 실패했습니다"), data.code ?? "");
    if ((res.status === 401 && path !== "/login") || error.code === "must_change") authChanged.dispatchEvent(new Event("change"));
    throw error;
  }
  return data as T;
}
export const get = <T>(path: string) => request<T>("GET", path);
export const post = <T>(path: string, body: unknown = {}) => request<T>("POST", path, body);
export const put = <T>(path: string, body: unknown) => request<T>("PUT", path, body);
export const del = <T>(path: string) => request<T>("DELETE", path);

export const message = (error: unknown) => (error instanceof Error ? error.message : String(error));

export type Menu = "syntax" | "algorithm" | "ai-data";
export type Level = "basic" | "intermediate" | "advanced";
export type Mode = "blank" | "write";
export type ProblemType = "blank" | "write" | "translate" | "fix" | "quiz";

export interface Me {
  username: string;
  role: "admin" | "user";
  mustChange: boolean;
}
export interface TopicSummary {
  id: string;
  title: string;
  menu: Menu;
  level: Level;
  langs: string[];
  core: boolean;
  ready: boolean;
  total: number;
  solved: number;
  byLang: Record<string, { total: number; solved: number }>;
}
export interface TopicDetail extends TopicSummary {
  guide: string;
  compare: { lang: string; code: string }[];
  problems: { id: string; title: string; langs: string[]; type: ProblemType; solvedLangs: string[] }[];
}
export interface Problem {
  id: string;
  type: ProblemType;
  title: string;
  prompt: string;
  lang: string;
  langs: string[];
  topic: { id: string; title: string; menu: Menu; level: Level };
  code: string;
  blankCount: number;
  from?: { lang: string; code: string };
  choices?: string[];
  hintCount: number;
  sampleInput: string;
  sampleOutput: string;
  timeLimitMs: number | null;
}
export interface Draft {
  code?: string;
  blanks?: string[];
  choice?: number;
}
export interface Attempt {
  id: number;
  wrongCount: number;
  hints: string[];
  draft: Draft | null;
  mode: Mode | null;
}
export interface Artifact {
  type: "image" | "table";
  data: string;
}
export interface CaseResult {
  status: "ok" | "error" | "timeout" | "memory";
  stdout: string;
  stderr: string;
  timeMs: number;
}
export interface RunResult {
  compile: { ok: boolean; output: string };
  cases: CaseResult[];
  artifacts: Artifact[];
}
export interface GradeResult {
  passed: boolean;
  messages: string[];
  compileError: string;
  cases: { passed: boolean; status: string; input: string; expected: string; actual: string; stderr: string; timeMs: number }[];
  artifacts: Artifact[];
}
export interface Solution {
  code: string;
  blanks: string[];
  choice?: number;
  explain: string;
}
export interface ProblemLink {
  problemId: string;
  lang: string;
  title: string;
  topicTitle: string;
}
export interface ScriptInfo {
  id: number;
  name: string;
  lang: string;
}
export interface Script extends ScriptInfo {
  code: string;
}
export interface Dashboard {
  resume: (ProblemLink & { mode: Mode | null }) | null;
  reviews: ProblemLink[];
  progress: { menu: Menu; levels: { level: Level; total: number; solved: number }[] }[];
  accuracy: { lang: string; total: number; clean: number }[];
  weak: { topicId: string; title: string; lang: string; average: number }[];
  activity: { day: string; count: number }[];
}
export interface AdminUser {
  id: number;
  username: string;
  role: "admin" | "user";
  disabled: boolean;
  mustChange: boolean;
  lastSeenAt: number | null;
  runsToday: number;
}

export const solveUrl = (problemId: string, lang: string, mode?: Mode | null) =>
  `/solve?${new URLSearchParams({ problem: problemId, lang, ...(mode ? { mode } : {}) })}`;
