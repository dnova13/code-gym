import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");

export interface LearningConfig {
  weak: { minAttempts: number; recentAttempts: number; minAverage: number };
  staleDays: number;
  quick: { size: number; weak: number; stale: number; fresh: number };
  reviewIntervalsDays: number[];
  maxRunsPerDay: number;
  timezone: string;
}

export const learning: LearningConfig = JSON.parse(readFileSync(path.join(ROOT, "config/learning.json"), "utf8"));

const env = process.env;
export const config = {
  port: Number(env.SERVER_PORT ?? 4300),
  host: env.SERVER_HOST ?? "127.0.0.1",
  dbPath: env.DB_PATH ?? path.join(ROOT, "data/code-gym.db"),
  runnerUrl: env.RUNNER_URL ?? "http://127.0.0.1:4301",
  runnerToken: env.RUNNER_TOKEN ?? "dev-runner-token",
  /** 계정을 처음 만들 때만 쓴다. 기본값은 두지 않는다 */
  adminInitialPassword: env.ADMIN_INITIAL_PASSWORD ?? "",
  /** HTTPS 뒤에서 돌릴 때 켠다 */
  cookieSecure: env.COOKIE_SECURE === "true",
  /** nginx 같은 프록시 뒤에서만 켠다. 켜면 X-Forwarded-For를 믿는다 */
  trustProxy: env.TRUST_PROXY === "true",
};
