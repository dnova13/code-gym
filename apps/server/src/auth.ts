import { createHash, randomBytes, randomInt, scrypt, timingSafeEqual } from "node:crypto";
import type { Db, UserRow } from "./db.ts";

const SESSION_MS = 30 * 24 * 60 * 60 * 1000;
export const SESSION_SECONDS = SESSION_MS / 1000;
const SCRYPT = { N: 2 ** 15, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };

function derive(password: string, salt: Buffer): Promise<Buffer> {
  return new Promise((resolve, reject) =>
    scrypt(password.normalize("NFKC"), salt, 32, SCRYPT, (err, key) => (err ? reject(err) : resolve(key))),
  );
}

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  return `scrypt$${salt.toString("base64")}$${(await derive(password, salt)).toString("base64")}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [, salt = "", hash = ""] = stored.split("$");
  const wanted = Buffer.from(hash, "base64");
  const given = await derive(password, Buffer.from(salt, "base64"));
  return wanted.length === given.length && timingSafeEqual(wanted, given);
}

// 없는 아이디도 같은 시간이 걸리게 해서 아이디 존재 여부를 숨긴다
const dummyHash = hashPassword(randomBytes(16).toString("hex"));
export async function checkLogin(db: Db, username: string, password: string): Promise<UserRow | null> {
  const user = db.prepare("SELECT * FROM users WHERE username = ?").get(username) as UserRow | undefined;
  const ok = await verifyPassword(password, user?.password_hash ?? (await dummyHash));
  return ok && user && !user.disabled ? user : null;
}

/** 헷갈리는 글자(0, O, 1, l 등)를 뺀 임시 비밀번호 */
export function temporaryPassword(): string {
  const alphabet = "abcdefghjkmnpqrstuvwxyz23456789";
  return Array.from({ length: 12 }, () => alphabet[randomInt(alphabet.length)]).join("");
}

export function validateNewPassword(password: string, username: string): string | null {
  if (password.length < 8) return "비밀번호는 8자 이상이어야 합니다";
  if (password.length > 200) return "비밀번호가 너무 깁니다";
  if (password.toLowerCase().includes(username.toLowerCase())) return "비밀번호에 아이디를 넣을 수 없습니다";
  return null;
}

const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

export function createSession(db: Db, userId: number): string {
  const token = randomBytes(32).toString("base64url");
  db.prepare("DELETE FROM sessions WHERE expires_at < ?").run(Date.now());
  db.prepare("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)").run(
    hashToken(token),
    userId,
    Date.now() + SESSION_MS,
  );
  return token;
}

export function userByToken(db: Db, token: string): UserRow | undefined {
  return db
    .prepare(
      `SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id
       WHERE s.token_hash = ? AND s.expires_at > ? AND u.disabled = 0`,
    )
    .get(hashToken(token), Date.now()) as UserRow | undefined;
}

export function deleteSession(db: Db, token: string): void {
  db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(hashToken(token));
}

/** 계정이 하나도 없을 때만 첫 관리자를 만든다. 첫 비밀번호는 로그인하면 바로 바꿔야 한다 */
export async function ensureAdmin(db: Db, initialPassword: string): Promise<boolean> {
  const { count } = db.prepare("SELECT COUNT(*) AS count FROM users").get() as { count: number };
  if (count > 0) return false;
  if (initialPassword.length < 12) {
    throw new Error("첫 관리자를 만들 수 없습니다. npm run env 로 .env에 ADMIN_INITIAL_PASSWORD(12자 이상)를 만든 뒤 다시 켜 주세요.");
  }
  db.prepare("INSERT INTO users (username, password_hash, role, must_change, created_at) VALUES ('admin', ?, 'admin', 1, ?)").run(
    await hashPassword(initialPassword),
    Date.now(),
  );
  return true;
}

/** 로그인 실패 횟수 제한. 서버를 다시 켜면 초기화된다 */
export class LoginLimiter {
  private failures = new Map<string, { count: number; until: number }>();
  constructor(
    private readonly max: number,
    private readonly windowMs = 10 * 60 * 1000,
  ) {}

  blocked(key: string): boolean {
    const entry = this.failures.get(key);
    if (!entry) return false;
    if (entry.until < Date.now()) {
      this.failures.delete(key);
      return false;
    }
    return entry.count >= this.max;
  }

  fail(key: string): void {
    if (this.failures.size > 10_000) this.failures.clear();
    const count = this.blocked(key) ? this.max : (this.failures.get(key)?.count ?? 0) + 1;
    this.failures.set(key, { count, until: Date.now() + this.windowMs });
  }

  reset(key: string): void {
    this.failures.delete(key);
  }
}
