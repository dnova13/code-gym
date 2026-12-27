import Fastify, { type FastifyInstance, type FastifyReply, type FastifyRequest } from "fastify";
import cookie from "@fastify/cookie";
import fastifyStatic from "@fastify/static";
import { existsSync } from "node:fs";
import path from "node:path";
import {
  LoginLimiter, SESSION_SECONDS, checkLogin, createSession, deleteSession, hashPassword,
  temporaryPassword, userByToken, validateNewPassword, verifyPassword,
} from "./auth.ts";
import { ROOT, config, learning } from "./config.ts";
import type { Content } from "./content.ts";
import type { Db, UserRow } from "./db.ts";
import { dayKey } from "./learning.ts";
import { RunnerError, type Runner } from "./runner.ts";
import { registerScriptRoutes } from "./scripts.ts";
import { registerStudyRoutes } from "./study.ts";

export class HttpError extends Error {
  constructor(
    readonly statusCode: number,
    message: string,
    readonly code = "",
  ) {
    super(message);
  }
}

declare module "fastify" {
  interface FastifyRequest {
    user: UserRow;
  }
}

export interface Deps {
  db: Db;
  content: Content;
  runner: Runner;
}

const COOKIE = "code_gym_session";
const text = (value: unknown, name: string, max = 200): string => {
  if (typeof value !== "string" || value.length === 0 || value.length > max) throw new HttpError(400, `${name}이(가) 올바르지 않습니다`);
  return value;
};

export async function buildApp({ db, content, runner }: Deps): Promise<FastifyInstance> {
  const app = Fastify({ trustProxy: config.trustProxy, bodyLimit: 512 * 1024 });
  await app.register(cookie);

  app.setErrorHandler((error: Error & { statusCode?: number; code?: string }, _req, reply) => {
    if (error instanceof RunnerError) return reply.code(503).send({ error: error.message });
    const status = error.statusCode ?? 500;
    if (status >= 500) console.error(error);
    return reply.code(status).send({ error: status >= 500 ? "서버 오류가 났습니다" : error.message, code: error.code ?? "" });
  });

  app.addHook("onSend", async (_req, reply) => {
    reply.header("x-content-type-options", "nosniff");
    reply.header("referrer-policy", "same-origin");
    reply.header("x-frame-options", "DENY");
  });

  // 다른 사이트에서 보낸 요청을 막는다
  app.addHook("onRequest", async (req) => {
    const origin = req.headers.origin;
    if (req.method !== "GET" && req.method !== "HEAD" && origin && URL.parse(origin)?.host !== req.headers.host) {
      throw new HttpError(403, "허용되지 않은 요청입니다");
    }
  });

  const setCookie = (reply: FastifyReply, token: string) =>
    reply.setCookie(COOKIE, token, { path: "/", httpOnly: true, sameSite: "lax", secure: config.cookieSecure, maxAge: SESSION_SECONDS });

  const authenticate = async (req: FastifyRequest) => {
    const token = req.cookies[COOKIE];
    const user = token ? userByToken(db, token) : undefined;
    if (!user) throw new HttpError(401, "로그인이 필요합니다");
    req.user = user;
    if (Date.now() - (user.last_seen_at ?? 0) > 60_000) {
      db.prepare("UPDATE users SET last_seen_at = ? WHERE id = ?").run(Date.now(), user.id);
    }
  };
  const publicUser = (u: UserRow) => {
    const row = db.prepare("SELECT lang_order, guide_level, code_px FROM settings WHERE user_id = ?").get(u.id) as { lang_order: string; guide_level: string; code_px: number | null } | undefined;
    return {
      username: u.username, role: u.role, mustChange: !!u.must_change,
      langOrder: row ? (JSON.parse(row.lang_order) as string[] | null) : null,
      guideLevel: row?.guide_level ?? "all",
      codeSize: row?.code_px ?? 13,
    };
  };
  const langs = new Set(content.topics.flatMap((t) => t.langs));

  const byPair = new LoginLimiter(5);
  const byIp = new LoginLimiter(30);
  const byName = new LoginLimiter(30);

  app.post<{ Body: { username?: string; password?: string } }>("/api/login", async (req, reply) => {
    const username = text(req.body?.username, "아이디", 50).trim();
    const password = text(req.body?.password, "비밀번호");
    const name = username.toLowerCase();
    const pair = `${req.ip}|${name}`;
    if (byPair.blocked(pair) || byIp.blocked(req.ip) || byName.blocked(name)) {
      throw new HttpError(429, "로그인을 여러 번 실패했습니다. 10분 뒤에 다시 시도해 주세요");
    }
    const user = await checkLogin(db, username, password);
    if (!user) {
      byPair.fail(pair);
      byIp.fail(req.ip);
      byName.fail(name);
      throw new HttpError(401, "아이디 또는 비밀번호가 맞지 않습니다");
    }
    byPair.reset(pair);
    byName.reset(name);
    setCookie(reply, createSession(db, user.id));
    return publicUser(user);
  });

  // 로그인만 하면 쓸 수 있는 것: 내 정보, 비밀번호 변경, 로그아웃
  await app.register(async (account) => {
    account.addHook("preHandler", authenticate);

    account.get("/api/me", async (req) => publicUser(req.user));

    account.post("/api/logout", async (req, reply) => {
      deleteSession(db, req.cookies[COOKIE]!);
      reply.clearCookie(COOKIE, { path: "/" });
      return { ok: true };
    });

    account.post<{ Body: { current?: string; next?: string } }>("/api/password", async (req, reply) => {
      const current = text(req.body?.current, "현재 비밀번호");
      const next = text(req.body?.next, "새 비밀번호", 500);
      const limitKey = `password|${req.user.id}`;
      if (byPair.blocked(limitKey)) throw new HttpError(429, "여러 번 틀렸습니다. 10분 뒤에 다시 시도해 주세요");
      if (!(await verifyPassword(current, req.user.password_hash))) {
        byPair.fail(limitKey);
        throw new HttpError(400, "현재 비밀번호가 맞지 않습니다");
      }
      const problem = validateNewPassword(next, req.user.username);
      if (problem) throw new HttpError(400, problem);
      if (next === current) throw new HttpError(400, "지금과 다른 비밀번호를 입력해 주세요");
      const hash = await hashPassword(next);
      db.transaction(() => {
        db.prepare("UPDATE users SET password_hash = ?, must_change = 0 WHERE id = ?").run(hash, req.user.id);
        db.prepare("DELETE FROM sessions WHERE user_id = ?").run(req.user.id); // 다른 기기 로그아웃
      })();
      setCookie(reply, createSession(db, req.user.id));
      return { ok: true };
    });
  });

  // 비밀번호를 바꾼 뒤에만 쓸 수 있는 것
  await app.register(async (member) => {
    member.addHook("preHandler", authenticate);
    member.addHook("preHandler", async (req) => {
      if (req.user.must_change) throw new HttpError(403, "먼저 비밀번호를 바꿔 주세요", "must_change");
    });
    /** 보낸 것만 바꾼다 */
    member.put<{ Body: { langOrder?: unknown; guideLevel?: unknown; codeSize?: unknown } }>("/api/settings", async (req) => {
      const { langOrder, guideLevel, codeSize } = req.body ?? {};
      const changes: [column: string, value: string | number][] = [];
      if (langOrder !== undefined) {
        if (!Array.isArray(langOrder) || langOrder.length === 0 || new Set(langOrder).size !== langOrder.length || !langOrder.every((l) => langs.has(l))) {
          throw new HttpError(400, "언어 순서가 올바르지 않습니다");
        }
        changes.push(["lang_order", JSON.stringify(langOrder)]);
      }
      if (guideLevel !== undefined) {
        if (!["all", "line", "word", "off"].includes(guideLevel as string)) throw new HttpError(400, "추천 코드 단계가 올바르지 않습니다");
        changes.push(["guide_level", guideLevel as string]);
      }
      if (codeSize !== undefined) {
        if (!Number.isInteger(codeSize) || (codeSize as number) < 10 || (codeSize as number) > 28) throw new HttpError(400, "코드 글자 크기는 10에서 28 사이여야 합니다");
        changes.push(["code_px", codeSize as number]);
      }
      if (changes.length === 0) throw new HttpError(400, "바꿀 설정이 없습니다");
      db.transaction(() => {
        db.prepare("INSERT OR IGNORE INTO settings (user_id, lang_order) VALUES (?, 'null')").run(req.user.id);
        for (const [column, value] of changes) db.prepare(`UPDATE settings SET ${column} = ? WHERE user_id = ?`).run(value, req.user.id);
      })();
      return { ok: true };
    });
    registerStudyRoutes(member, { db, content, runner });
    registerScriptRoutes(member, { db, content, runner });

    await member.register(async (admin) => {
      admin.addHook("preHandler", async (req) => {
        if (req.user.role !== "admin") throw new HttpError(403, "관리자만 쓸 수 있습니다");
      });

      const findUser = (id: string): UserRow => {
        const user = db.prepare("SELECT * FROM users WHERE id = ?").get(Number(id)) as UserRow | undefined;
        if (!user) throw new HttpError(404, "없는 사용자입니다");
        return user;
      };
      const guardLastAdmin = (user: UserRow) => {
        const { count } = db
          .prepare("SELECT COUNT(*) AS count FROM users WHERE role = 'admin' AND disabled = 0 AND id <> ?")
          .get(user.id) as { count: number };
        if (user.role === "admin" && count === 0) throw new HttpError(400, "마지막 관리자는 중지하거나 삭제할 수 없습니다");
      };

      admin.get("/api/admin/users", async () =>
        (
          db
            .prepare(
              `SELECT u.*, COALESCE(r.count, 0) AS runs FROM users u
               LEFT JOIN runs r ON r.user_id = u.id AND r.day = ? ORDER BY u.id`,
            )
            .all(dayKey(Date.now(), learning.timezone)) as (UserRow & { runs: number })[]
        ).map((u) => ({
          id: u.id, username: u.username, role: u.role, disabled: !!u.disabled,
          mustChange: !!u.must_change, lastSeenAt: u.last_seen_at, runsToday: u.runs,
        })),
      );

      admin.post<{ Body: { username?: string } }>("/api/admin/users", async (req) => {
        const username = text(req.body?.username, "아이디", 50).trim();
        if (!/^[A-Za-z0-9._-]{2,30}$/.test(username)) throw new HttpError(400, "아이디는 영문, 숫자, . _ - 로 2~30자여야 합니다");
        if (db.prepare("SELECT 1 FROM users WHERE username = ?").get(username)) throw new HttpError(409, "이미 있는 아이디입니다");
        const password = temporaryPassword();
        db.prepare("INSERT INTO users (username, password_hash, must_change, created_at) VALUES (?, ?, 1, ?)").run(
          username, await hashPassword(password), Date.now(),
        );
        return { username, password };
      });

      admin.post<{ Params: { id: string } }>("/api/admin/users/:id/reset", async (req) => {
        const user = findUser(req.params.id);
        if (user.id === req.user.id) throw new HttpError(400, "본인 비밀번호는 프로필에서 바꿔 주세요");
        const password = temporaryPassword();
        const hash = await hashPassword(password);
        db.transaction(() => {
          db.prepare("UPDATE users SET password_hash = ?, must_change = 1 WHERE id = ?").run(hash, user.id);
          db.prepare("DELETE FROM sessions WHERE user_id = ?").run(user.id);
        })();
        return { username: user.username, password };
      });

      admin.post<{ Params: { id: string }; Body: { disabled?: boolean } }>("/api/admin/users/:id/disabled", async (req) => {
        const user = findUser(req.params.id);
        const disabled = req.body?.disabled === true;
        if (disabled) guardLastAdmin(user);
        db.transaction(() => {
          db.prepare("UPDATE users SET disabled = ? WHERE id = ?").run(disabled ? 1 : 0, user.id);
          if (disabled) db.prepare("DELETE FROM sessions WHERE user_id = ?").run(user.id);
        })();
        return { ok: true };
      });

      admin.delete<{ Params: { id: string } }>("/api/admin/users/:id", async (req) => {
        const user = findUser(req.params.id);
        guardLastAdmin(user);
        db.prepare("DELETE FROM users WHERE id = ?").run(user.id);
        return { ok: true };
      });
    });
  });

  const dist = path.join(ROOT, "apps/web/dist");
  if (existsSync(dist)) await app.register(fastifyStatic, { root: dist });
  app.setNotFoundHandler((req, reply) => {
    if (req.method === "GET" && !req.url.startsWith("/api/") && existsSync(dist)) return reply.sendFile("index.html");
    return reply.code(404).send({ error: "없는 주소입니다" });
  });
  return app;
}
