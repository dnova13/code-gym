import Database from "better-sqlite3";
import { mkdirSync } from "node:fs";
import path from "node:path";

export type Db = Database.Database;

export interface UserRow {
  id: number;
  username: string;
  password_hash: string;
  role: "admin" | "user";
  must_change: number;
  disabled: number;
  created_at: number;
  last_seen_at: number | null;
}

export interface AttemptRow {
  id: number;
  user_id: number;
  problem_id: string;
  topic_id: string;
  lang: string;
  mode: "blank" | "write" | null;
  started_at: number;
  updated_at: number;
  finished_at: number | null;
  wrong_count: number;
  hint_count: number;
  /** 추천 코드를 보며 썼으면 1 */
  assisted: number;
  solved: number;
  score: number | null;
  draft: string | null;
}

export function openDb(file: string): Db {
  if (file !== ":memory:") mkdirSync(path.dirname(file), { recursive: true });
  const db = new Database(file);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY,
      username TEXT NOT NULL UNIQUE COLLATE NOCASE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'user')),
      must_change INTEGER NOT NULL DEFAULT 0,
      disabled INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL,
      last_seen_at INTEGER
    );
    CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS attempts (
      id INTEGER PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      problem_id TEXT NOT NULL,
      topic_id TEXT NOT NULL,
      lang TEXT NOT NULL,
      mode TEXT,
      started_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL,
      finished_at INTEGER,
      wrong_count INTEGER NOT NULL DEFAULT 0,
      hint_count INTEGER NOT NULL DEFAULT 0,
      solved INTEGER NOT NULL DEFAULT 0,
      score REAL,
      draft TEXT
    );
    CREATE INDEX IF NOT EXISTS attempts_by_user ON attempts (user_id, finished_at);
    CREATE TABLE IF NOT EXISTS reviews (
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      problem_id TEXT NOT NULL,
      lang TEXT NOT NULL,
      stage INTEGER NOT NULL,
      due_at INTEGER NOT NULL,
      PRIMARY KEY (user_id, problem_id, lang)
    );
    CREATE TABLE IF NOT EXISTS runs (
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      day TEXT NOT NULL,
      count INTEGER NOT NULL,
      PRIMARY KEY (user_id, day)
    );
    CREATE TABLE IF NOT EXISTS scripts (
      id INTEGER PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      lang TEXT NOT NULL,
      code TEXT NOT NULL,
      updated_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS free_codes (
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      problem_id TEXT NOT NULL,
      lang TEXT NOT NULL,
      code TEXT NOT NULL,
      PRIMARY KEY (user_id, problem_id, lang)
    );
    CREATE TABLE IF NOT EXISTS settings (
      user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      lang_order TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS scripts_by_user ON scripts (user_id);
  `);
  // 전에 만든 DB에 나중에 생긴 칸을 더한다
  const addColumn = (table: string, name: string, type: string) => {
    const columns = db.pragma(`table_info(${table})`) as { name: string }[];
    if (!columns.some((c) => c.name === name)) db.exec(`ALTER TABLE ${table} ADD COLUMN ${name} ${type}`);
  };
  addColumn("attempts", "assisted", "INTEGER NOT NULL DEFAULT 0");
  addColumn("settings", "guide_level", "TEXT NOT NULL DEFAULT 'all'");
  addColumn("settings", "code_px", "INTEGER"); // 고른 적이 없으면 비어 있다
  return db;
}
