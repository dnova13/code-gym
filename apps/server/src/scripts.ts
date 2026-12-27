import type { FastifyInstance } from "fastify";
import { HttpError, type Deps } from "./app.ts";
import { MAX_CODE } from "./study.ts";

const MAX_SCRIPTS = 200;
const MAX_NAME = 60;

interface ScriptRow {
  id: number;
  name: string;
  lang: string;
  code: string;
}
type Body = { name?: unknown; lang?: unknown; code?: unknown };

/** 자유 스크립트와, 문제마다 하나씩 있는 자유 입력 코드. 만든 사람만 볼 수 있다 */
export function registerScriptRoutes(app: FastifyInstance, { db, content }: Deps): void {
  const langs = new Set(content.topics.flatMap((t) => t.langs));

  const readName = (value: unknown): string => {
    const name = typeof value === "string" ? value.trim() : "";
    if (!name || name.length > MAX_NAME) throw new HttpError(400, `이름은 1~${MAX_NAME}자로 적어 주세요`);
    return name;
  };
  const readCode = (value: unknown): string => {
    if (typeof value !== "string") throw new HttpError(400, "코드가 올바르지 않습니다");
    if (value.length > MAX_CODE) throw new HttpError(413, "코드가 너무 깁니다");
    return value;
  };
  const find = (id: string, userId: number): ScriptRow => {
    const row = db.prepare("SELECT id, name, lang, code FROM scripts WHERE id = ? AND user_id = ?").get(Number(id), userId) as ScriptRow | undefined;
    if (!row) throw new HttpError(404, "없는 스크립트입니다");
    return row;
  };

  app.get("/api/scripts", async (req) => db.prepare("SELECT id, name, lang FROM scripts WHERE user_id = ? ORDER BY id DESC").all(req.user.id));

  app.get<{ Params: { id: string } }>("/api/scripts/:id", async (req) => find(req.params.id, req.user.id));

  app.post<{ Body: Body }>("/api/scripts", async (req) => {
    const name = readName(req.body?.name);
    const lang = String(req.body?.lang);
    const code = readCode(req.body?.code);
    if (!langs.has(lang)) throw new HttpError(400, "쓸 수 없는 언어입니다");
    const { count } = db.prepare("SELECT COUNT(*) AS count FROM scripts WHERE user_id = ?").get(req.user.id) as { count: number };
    if (count >= MAX_SCRIPTS) throw new HttpError(400, `스크립트는 ${MAX_SCRIPTS}개까지 만들 수 있습니다`);
    const { lastInsertRowid } = db
      .prepare("INSERT INTO scripts (user_id, name, lang, code, updated_at) VALUES (?, ?, ?, ?, ?)")
      .run(req.user.id, name, lang, code, Date.now());
    return find(String(lastInsertRowid), req.user.id);
  });

  app.put<{ Params: { id: string }; Body: Body }>("/api/scripts/:id", async (req) => {
    const script = find(req.params.id, req.user.id);
    const name = req.body?.name === undefined ? script.name : readName(req.body.name);
    const code = req.body?.code === undefined ? script.code : readCode(req.body.code);
    db.prepare("UPDATE scripts SET name = ?, code = ?, updated_at = ? WHERE id = ?").run(name, code, Date.now(), script.id);
    return { ok: true };
  });

  app.delete<{ Params: { id: string } }>("/api/scripts/:id", async (req) => {
    db.prepare("DELETE FROM scripts WHERE id = ?").run(find(req.params.id, req.user.id).id);
    return { ok: true };
  });

  type FreeQuery = { Querystring: { problem?: string; lang?: string } };
  const readTarget = (query: FreeQuery["Querystring"]): [string, string] => {
    const problem = content.problem(String(query.problem));
    if (!problem) throw new HttpError(404, "없는 문제입니다");
    if (!problem.langs.includes(String(query.lang))) throw new HttpError(400, "이 문제에 없는 언어입니다");
    return [problem.id, String(query.lang)];
  };

  app.get<FreeQuery>("/api/free", async (req) => {
    const row = db
      .prepare("SELECT code FROM free_codes WHERE user_id = ? AND problem_id = ? AND lang = ?")
      .get(req.user.id, ...readTarget(req.query)) as { code: string } | undefined;
    return { code: row?.code ?? null };
  });

  app.put<FreeQuery & { Body: Body }>("/api/free", async (req) => {
    db.prepare(
      `INSERT INTO free_codes (user_id, problem_id, lang, code) VALUES (?, ?, ?, ?)
       ON CONFLICT (user_id, problem_id, lang) DO UPDATE SET code = excluded.code`,
    ).run(req.user.id, ...readTarget(req.query), readCode(req.body?.code));
    return { ok: true };
  });
}
