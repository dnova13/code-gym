import type { FastifyInstance } from "fastify";
import { HttpError, type Deps } from "./app.ts";
import { learning } from "./config.ts";
import { answerCode, blankCode, fillBlanks, starterCode, type Problem, type Topic } from "./content.ts";
import type { AttemptRow } from "./db.ts";
import { gradeCode, timeLimit, type GradeResult } from "./grade.ts";
import { DAY_MS, dayKey, nextReview, pickQuick, scoreAttempt, topicStats, type QuickCandidate } from "./learning.ts";

type Mode = "blank" | "write";
interface Draft {
  code?: string;
  blanks?: string[];
  choice?: number;
}

export const MAX_CODE = 100_000;

export function registerStudyRoutes(app: FastifyInstance, { db, content, runner }: Deps): void {
  const allProblems = content.topics.flatMap((t) => t.problems);

  /** 실제로 쓰는 형식. 알고리즘은 빈칸과 직접 쓰기 중에 고를 수 있다 */
  const isBlank = (p: Problem, mode: Mode | null) => p.type === "blank" || (p.langs.length > 1 && mode === "blank");

  const publicProblem = (p: Problem, lang: string, mode: Mode | null) => {
    const source = p.sources[lang] ?? "";
    const blank = isBlank(p, mode) ? blankCode(source) : null;
    const topic = content.topic(p.topicId)!;
    return {
      id: p.id,
      type: p.langs.length > 1 ? (blank ? "blank" : "write") : p.type,
      title: p.title,
      prompt: p.prompt,
      lang,
      langs: p.langs,
      topic: { id: topic.id, title: topic.title, menu: topic.menu, level: topic.level },
      code: p.type === "quiz" ? source : (blank?.code ?? p.buggy ?? starterCode(source)),
      blankCount: blank?.answers.length ?? 0,
      from: p.from,
      choices: p.choices,
      hintCount: p.hints.length,
      sampleInput: p.tests[0]?.stdin ?? "",
      sampleOutput: p.tests[0]?.expected ?? "",
      timeLimitMs: p.timeLimitMs ? timeLimit(p, lang) : null,
    };
  };

  const solution = (p: Problem, lang: string, mode: Mode | null) => ({
    code: p.type === "quiz" ? "" : answerCode(p.sources[lang] ?? ""),
    blanks: isBlank(p, mode) ? blankCode(p.sources[lang] ?? "").answers : [],
    choice: p.answer,
    explain: p.explain,
  });

  const attemptView = (a: AttemptRow, p: Problem) => ({
    id: a.id,
    wrongCount: a.wrong_count,
    hints: p.hints.slice(0, a.hint_count),
    draft: a.draft ? (JSON.parse(a.draft) as Draft) : null,
    mode: a.mode,
    solved: !!a.solved,
    finished: a.finished_at !== null,
  });

  const countRun = (userId: number) => {
    const day = dayKey(Date.now(), learning.timezone);
    const row = db.prepare("SELECT count FROM runs WHERE user_id = ? AND day = ?").get(userId, day) as { count: number } | undefined;
    if ((row?.count ?? 0) >= learning.maxRunsPerDay) throw new HttpError(429, "오늘 실행할 수 있는 횟수를 모두 썼습니다");
    db.prepare(
      "INSERT INTO runs (user_id, day, count) VALUES (?, ?, 1) ON CONFLICT (user_id, day) DO UPDATE SET count = count + 1",
    ).run(userId, day);
  };

  // 한 사람이 동시에 여러 번 실행하지 못하게 한다
  const running = new Set<number>();
  const exclusive = async <T>(userId: number, job: () => Promise<T>): Promise<T> => {
    if (running.has(userId)) throw new HttpError(429, "앞에서 실행한 코드가 아직 끝나지 않았습니다");
    running.add(userId);
    try {
      return await job();
    } finally {
      running.delete(userId);
    }
  };

  const finish = db.transaction((a: AttemptRow, solved: boolean) => {
    const now = Date.now();
    const score = scoreAttempt({ solved, wrongCount: a.wrong_count, hintCount: a.hint_count + a.assisted });
    db.prepare("UPDATE attempts SET finished_at = ?, updated_at = ?, solved = ?, score = ? WHERE id = ?").run(
      now, now, solved ? 1 : 0, score, a.id,
    );
    const key = [a.user_id, a.problem_id, a.lang] as const;
    const row = db.prepare("SELECT stage, due_at AS dueAt FROM reviews WHERE user_id = ? AND problem_id = ? AND lang = ?").get(...key) as
      | { stage: number; dueAt: number }
      | undefined;
    const next = nextReview(row, score, now, learning);
    if (next) {
      db.prepare(
        `INSERT INTO reviews (user_id, problem_id, lang, stage, due_at) VALUES (?, ?, ?, ?, ?)
         ON CONFLICT (user_id, problem_id, lang) DO UPDATE SET stage = excluded.stage, due_at = excluded.due_at`,
      ).run(...key, next.stage, next.dueAt);
    } else if (row) {
      db.prepare("DELETE FROM reviews WHERE user_id = ? AND problem_id = ? AND lang = ?").run(...key);
    }
  });

  /** 하루 넘게 방치한 문제를 정리한다. 틀린 채로 두었으면 못 맞힌 것으로 센다 */
  const sweep = (userId: number) => {
    const old = db
      .prepare("SELECT * FROM attempts WHERE user_id = ? AND finished_at IS NULL AND updated_at < ?")
      .all(userId, Date.now() - DAY_MS) as AttemptRow[];
    for (const a of old) {
      if (a.wrong_count > 0) finish(a, false);
      else db.prepare("DELETE FROM attempts WHERE id = ?").run(a.id);
    }
  };

  const finishedOf = (userId: number) =>
    db.prepare("SELECT * FROM attempts WHERE user_id = ? AND finished_at IS NOT NULL ORDER BY finished_at").all(userId) as AttemptRow[];

  const statsOf = (rows: AttemptRow[]) =>
    topicStats(
      rows.map((a) => ({ topicId: a.topic_id, lang: a.lang, score: a.score!, finishedAt: a.finished_at! })),
      learning,
    );

  const dueReviews = (userId: number) =>
    (
      db.prepare("SELECT problem_id, lang FROM reviews WHERE user_id = ? AND due_at <= ? ORDER BY due_at").all(userId, Date.now()) as {
        problem_id: string;
        lang: string;
      }[]
    ).flatMap(({ problem_id, lang }) => {
      const p = content.problem(problem_id);
      return p ? [{ problemId: p.id, lang, title: p.title, topicTitle: content.topic(p.topicId)!.title }] : [];
    });

  const solvedSet = (userId: number) =>
    new Set(
      (
        db.prepare("SELECT DISTINCT problem_id, lang FROM attempts WHERE user_id = ? AND solved = 1").all(userId) as {
          problem_id: string;
          lang: string;
        }[]
      ).flatMap((r) => [r.problem_id, `${r.problem_id}|${r.lang}`]),
    );

  const findProblem = (id: unknown, lang: unknown): { problem: Problem; lang: string } => {
    const problem = content.problem(String(id));
    if (!problem) throw new HttpError(404, "없는 문제입니다");
    const chosen = problem.langs.length === 1 ? problem.langs[0]! : String(lang);
    if (!problem.langs.includes(chosen)) throw new HttpError(400, "이 문제에서 쓸 수 없는 언어입니다");
    return { problem, lang: chosen };
  };

  const openAttempt = (id: string, userId: number): { attempt: AttemptRow; problem: Problem } => {
    const attempt = db.prepare("SELECT * FROM attempts WHERE id = ? AND user_id = ?").get(Number(id), userId) as AttemptRow | undefined;
    const problem = attempt && content.problem(attempt.problem_id);
    if (!attempt || !problem) throw new HttpError(404, "풀이 기록이 없습니다");
    if (attempt.finished_at !== null) throw new HttpError(409, "이미 끝난 문제입니다");
    return { attempt, problem };
  };

  const topicSummary = (t: Topic, solved: Set<string>) => ({
    id: t.id, title: t.title, menu: t.menu, level: t.level, langs: t.langs, core: t.core, ready: t.ready,
    total: t.problems.length,
    solved: t.problems.filter((p) => solved.has(p.id)).length,
    byLang: Object.fromEntries(
      t.langs.map((lang) => {
        const mine = t.problems.filter((p) => p.langs.includes(lang));
        return [lang, { total: mine.length, solved: mine.filter((p) => solved.has(`${p.id}|${lang}`)).length }];
      }),
    ),
  });

  app.get("/api/catalog", async (req) => {
    const solved = solvedSet(req.user.id);
    return content.topics.map((t) => topicSummary(t, solved));
  });

  /** 이 주제가 있는 메뉴의 문제를 기초 첫 문제부터 고급 마지막 문제까지 차례로 준다 */
  app.get<{ Querystring: { topic?: string; lang?: string } }>("/api/course", async (req) => {
    const { topic, lang } = req.query;
    const menu = content.topic(String(topic))?.menu;
    if (!menu) throw new HttpError(404, "없는 주제입니다");
    return content.topics
      .filter((t) => t.menu === menu && t.ready)
      .flatMap((t) => t.problems.filter((p) => p.langs.includes(String(lang))).map((p) => ({ id: p.id, title: p.title, topic: t.title, level: t.level })));
  });

  app.get<{ Params: { id: string } }>("/api/topics/:id", async (req) => {
    const t = content.topic(req.params.id);
    if (!t) throw new HttpError(404, "없는 주제입니다");
    const solved = solvedSet(req.user.id);
    return {
      ...topicSummary(t, solved),
      guide: t.guide,
      compare: t.compare,
      problems: t.problems.map((p) => ({
        id: p.id, title: p.title, langs: p.langs,
        type: p.type,
        solvedLangs: p.langs.filter((lang) => solved.has(`${p.id}|${lang}`)),
      })),
    };
  });

  app.post<{ Body: { problemId?: string; lang?: string; mode?: string; restart?: boolean } }>("/api/attempts", async (req) => {
    const { problem, lang } = findProblem(req.body?.problemId, req.body?.lang);
    sweep(req.user.id);
    const mode: Mode | null = problem.langs.length > 1 ? (req.body?.mode === "write" ? "write" : "blank") : null;
    const find = () =>
      db
        .prepare(
          `SELECT * FROM attempts WHERE user_id = ? AND problem_id = ? AND lang = ? AND mode IS ? AND finished_at IS NULL
           ORDER BY id DESC LIMIT 1`,
        )
        .get(req.user.id, problem.id, lang, mode) as AttemptRow | undefined;
    if (!find()) {
      const now = Date.now();
      db.prepare(
        "INSERT INTO attempts (user_id, problem_id, topic_id, lang, mode, started_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
      ).run(req.user.id, problem.id, problem.topicId, lang, mode, now, now);
    }
    return { attempt: attemptView(find()!, problem), problem: publicProblem(problem, lang, mode) };
  });

  const readDraft = (body: Draft | undefined): Draft => {
    const draft: Draft = {};
    if (typeof body?.code === "string") draft.code = body.code;
    if (Array.isArray(body?.blanks)) draft.blanks = body.blanks.slice(0, 50).map((b) => String(b).slice(0, 300));
    if (typeof body?.choice === "number") draft.choice = body.choice;
    if ((draft.code?.length ?? 0) > MAX_CODE) throw new HttpError(413, "코드가 너무 깁니다");
    return draft;
  };

  app.put<{ Params: { id: string }; Body: Draft }>("/api/attempts/:id/draft", async (req) => {
    const { attempt } = openAttempt(req.params.id, req.user.id);
    db.prepare("UPDATE attempts SET draft = ?, updated_at = ? WHERE id = ?").run(JSON.stringify(readDraft(req.body)), Date.now(), attempt.id);
    return { ok: true };
  });

  app.post<{ Params: { id: string } }>("/api/attempts/:id/hint", async (req) => {
    const { attempt, problem } = openAttempt(req.params.id, req.user.id);
    const count = Math.min(attempt.hint_count + 1, problem.hints.length);
    db.prepare("UPDATE attempts SET hint_count = ?, updated_at = ? WHERE id = ?").run(count, Date.now(), attempt.id);
    return { hints: problem.hints.slice(0, count) };
  });

  /** 추천 코드를 보며 쓴 풀이로 표시한다. 채점할 때 힌트를 본 것과 같게 센다 */
  app.post<{ Params: { id: string } }>("/api/attempts/:id/assist", async (req) => {
    const { attempt } = openAttempt(req.params.id, req.user.id);
    db.prepare("UPDATE attempts SET assisted = 1 WHERE id = ?").run(attempt.id);
    return { ok: true };
  });

  /** 추천 코드에 쓸 답. 첫 번째가 모범 답안이고, 나머지는 다른 풀이다 */
  app.get<{ Querystring: { problem?: string; lang?: string } }>("/api/guide", async (req) => {
    const { problem, lang } = findProblem(req.query.problem, req.query.lang);
    return { codes: problem.type === "quiz" ? [] : [problem.sources[lang]!, ...(problem.others[lang] ?? [])].map(answerCode) };
  });

  app.post<{ Params: { id: string } }>("/api/attempts/:id/answer", async (req) => {
    const { attempt, problem } = openAttempt(req.params.id, req.user.id);
    finish(attempt, false);
    return solution(problem, attempt.lang, attempt.mode);
  });

  app.post<{ Params: { id: string }; Body: Draft }>("/api/attempts/:id/submit", async (req) =>
    exclusive(req.user.id, async () => {
      const { attempt, problem } = openAttempt(req.params.id, req.user.id);
      const draft = readDraft(req.body);
      let result: GradeResult;
      if (problem.type === "quiz") {
        if (draft.choice === undefined) throw new HttpError(400, "답을 골라 주세요");
        result = { passed: draft.choice === problem.answer, messages: [], compileError: "", cases: [], artifacts: [] };
      } else {
        let code = draft.code ?? "";
        if (isBlank(problem, attempt.mode)) {
          const blank = blankCode(problem.sources[attempt.lang]!);
          if (blank.answers.some((_, i) => !draft.blanks?.[i]?.trim())) throw new HttpError(400, "빈칸을 모두 채워 주세요");
          code = fillBlanks(blank.code, draft.blanks!);
        }
        if (!code.trim()) throw new HttpError(400, "코드를 입력해 주세요");
        countRun(req.user.id);
        result = await gradeCode(problem, attempt.lang, code, runner); // 실행 서비스 오류는 오답으로 세지 않는다
      }
      db.prepare("UPDATE attempts SET draft = ?, wrong_count = wrong_count + ?, updated_at = ? WHERE id = ?").run(
        JSON.stringify(draft), result.passed ? 0 : 1, Date.now(), attempt.id,
      );
      if (!result.passed) return { result, solution: null };
      finish(attempt, true);
      return { result, solution: solution(problem, attempt.lang, attempt.mode) };
    }),
  );

  app.post<{ Body: { lang?: string; code?: string; input?: string } }>("/api/run", async (req) => {
    const { lang, code, input } = req.body ?? {};
    if (typeof lang !== "string" || typeof code !== "string" || !code.trim()) throw new HttpError(400, "코드를 입력해 주세요");
    if (code.length > MAX_CODE) throw new HttpError(413, "코드가 너무 깁니다");
    return exclusive(req.user.id, async () => {
      countRun(req.user.id);
      return runner({ lang, code, inputs: [String(input ?? "")], timeoutMs: lang === "python-ai" ? 30_000 : 10_000 });
    });
  });

  app.post<{ Body: { lang?: string; code?: string } }>("/api/format", async (req) => {
    const { lang, code } = req.body ?? {};
    if (typeof lang !== "string" || typeof code !== "string" || !code.trim()) throw new HttpError(400, "코드를 입력해 주세요");
    if (code.length > MAX_CODE) throw new HttpError(413, "코드가 너무 깁니다");
    return exclusive(req.user.id, async () => {
      const { cases } = await runner({ lang: `format-${lang}`, code, inputs: [""], timeoutMs: 15_000 });
      const result = cases[0];
      if (result?.status !== "ok" || !result.stdout.trim()) throw new HttpError(422, "정리하지 못했습니다. 괄호나 따옴표가 빠지지 않았는지 확인해 주세요");
      return { code: result.stdout };
    });
  });

  const candidatesFor = (target: string, lang: string): Problem[] => {
    const menu = target === "algorithm" ? "algorithm" : target === "ai-data" ? "ai-data" : "syntax";
    const wanted = menu === "ai-data" ? "python-ai" : menu === "algorithm" ? lang : target;
    return content.topics.filter((t) => t.menu === menu && t.core).flatMap((t) => t.problems.filter((p) => p.langs.includes(wanted)));
  };

  app.get<{ Params: { target: string } }>("/api/quick/:target", async (req) => ({ summary: content.quickSummary(req.params.target) }));

  app.post<{ Body: { target?: string; lang?: string; exclude?: string[] } }>("/api/quick", async (req) => {
    const target = String(req.body?.target ?? "");
    const lang = target === "ai-data" ? "python-ai" : target === "algorithm" ? String(req.body?.lang) : target;
    const problems = candidatesFor(target, lang);
    if (problems.length === 0) throw new HttpError(400, "아직 준비된 핵심 문제가 없습니다");
    sweep(req.user.id);
    const finished = finishedOf(req.user.id);
    const lastAt = new Map(finished.map((a) => [`${a.problem_id}|${a.lang}`, a.finished_at!]));
    const candidates: QuickCandidate[] = problems.map((p) => ({
      problemId: p.id, topicId: p.topicId, lang,
      blank: isBlank(p, "blank"),
      lastAt: lastAt.get(`${p.id}|${lang}`) ?? 0,
    }));
    const exclude = new Set(Array.isArray(req.body?.exclude) ? req.body.exclude.map(String) : []);
    const picked = pickQuick(candidates, statsOf(finished), exclude, Date.now(), learning);
    return picked.map((c) => ({
      problemId: c.problemId, lang, reason: c.reason,
      title: content.problem(c.problemId)!.title,
      topicTitle: content.topic(c.topicId)!.title,
    }));
  });

  app.get("/api/dashboard", async (req) => {
    const userId = req.user.id;
    sweep(userId);
    const finished = finishedOf(userId);
    const solved = solvedSet(userId);

    const progress = (["syntax", "algorithm", "ai-data"] as const).map((menu) => ({
      menu,
      levels: (["basic", "intermediate", "advanced"] as const).map((level) => {
        const problems = allProblems.filter((p) => {
          const t = content.topic(p.topicId)!;
          return t.menu === menu && t.level === level;
        });
        return { level, total: problems.length, solved: problems.filter((p) => solved.has(p.id)).length };
      }),
    }));

    const byLang = new Map<string, { total: number; clean: number }>();
    for (const a of finished) {
      const entry = byLang.get(a.lang) ?? { total: 0, clean: 0 };
      entry.total++;
      if (a.score === 0) entry.clean++;
      byLang.set(a.lang, entry);
    }

    const weak = [...statsOf(finished).values()]
      .filter((s) => s.weak && content.topic(s.topicId))
      .sort((a, b) => b.average - a.average || b.lastAt - a.lastAt)
      .slice(0, 5)
      .map((s) => ({ topicId: s.topicId, title: content.topic(s.topicId)!.title, lang: s.lang, average: s.average }));

    const perDay = new Map<string, number>();
    for (const a of finished) {
      const day = dayKey(a.finished_at!, learning.timezone);
      perDay.set(day, (perDay.get(day) ?? 0) + 1);
    }
    const activity = Array.from({ length: 28 }, (_, i) => {
      const day = dayKey(Date.now() - (27 - i) * DAY_MS, learning.timezone);
      return { day, count: perDay.get(day) ?? 0 };
    });

    const open = (
      db
        .prepare(
          `SELECT * FROM attempts WHERE user_id = ? AND finished_at IS NULL
           AND (draft IS NOT NULL OR wrong_count > 0 OR hint_count > 0) ORDER BY updated_at DESC LIMIT 1`,
        )
        .all(userId) as AttemptRow[]
    ).flatMap((a) => {
      const p = content.problem(a.problem_id);
      return p ? [{ problemId: p.id, lang: a.lang, mode: a.mode, title: p.title, topicTitle: content.topic(p.topicId)!.title }] : [];
    })[0];

    return {
      resume: open ?? null,
      reviews: dueReviews(userId),
      progress,
      accuracy: [...byLang].map(([lang, v]) => ({ lang, ...v })),
      weak,
      activity,
    };
  });
}
