import { createServer } from "node:http";
import { timingSafeEqual } from "node:crypto";
import { execute, type RunRequest } from "./execute.ts";
import { languages } from "./languages.ts";

const PORT = Number(process.env.RUNNER_PORT ?? 4301);
const HOST = process.env.RUNNER_HOST ?? "127.0.0.1";
const TOKEN = process.env.RUNNER_TOKEN ?? "dev-runner-token";
const CONCURRENCY = Number(process.env.RUNNER_CONCURRENCY ?? 2);
const MAX_QUEUE = 20;
const MAX_BODY = 2 * 1024 * 1024;

if (HOST !== "127.0.0.1" && TOKEN === "dev-runner-token") {
  console.error("RUNNER_TOKEN을 설정해야 외부 주소에서 실행할 수 있습니다.");
  process.exit(1);
}

// 동시에 CONCURRENCY개만 실행하고 나머지는 줄을 세운다
let active = 0;
const waiting: (() => void)[] = [];
async function withSlot<T>(job: () => Promise<T>): Promise<T> {
  if (active >= CONCURRENCY) {
    if (waiting.length >= MAX_QUEUE) throw new Error("실행 대기가 많습니다. 잠시 뒤에 다시 시도해 주세요.");
    await new Promise<void>((resolve) => waiting.push(resolve));
  } else active++;
  try {
    return await job();
  } finally {
    const next = waiting.shift();
    if (next) next();
    else active--;
  }
}

function authorized(header: string | undefined): boolean {
  const given = Buffer.from(header ?? "");
  const wanted = Buffer.from(`Bearer ${TOKEN}`);
  return given.length === wanted.length && timingSafeEqual(given, wanted);
}

function parse(body: string): RunRequest {
  const data = JSON.parse(body) as Partial<RunRequest>;
  if (typeof data.lang !== "string" || !Object.hasOwn(languages, data.lang)) throw new Error("지원하지 않는 언어입니다");
  if (typeof data.code !== "string") throw new Error("코드가 없습니다");
  const inputs = Array.isArray(data.inputs) && data.inputs.length > 0 ? data.inputs.map(String) : [""];
  if (inputs.length > 30) throw new Error("입력값이 너무 많습니다");
  const timeoutMs = Math.min(Math.max(Number(data.timeoutMs) || 10_000, 100), 60_000);
  return { lang: data.lang, code: data.code, inputs, timeoutMs };
}

createServer(async (req, res) => {
  const send = (status: number, body: unknown) => {
    res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(body));
  };
  if (req.url === "/health") return send(200, { ok: true });
  if (req.method !== "POST" || req.url !== "/run") return send(404, { error: "없는 주소입니다" });
  if (!authorized(req.headers.authorization)) return send(401, { error: "인증 실패" });
  try {
    const chunks: Buffer[] = [];
    let size = 0;
    for await (const chunk of req) {
      size += (chunk as Buffer).length;
      if (size > MAX_BODY) return send(413, { error: "코드나 입력이 너무 큽니다" });
      chunks.push(chunk as Buffer);
    }
    const job = parse(Buffer.concat(chunks).toString("utf8"));
    send(200, await withSlot(() => execute(job)));
  } catch (error) {
    send(500, { error: error instanceof Error ? error.message : String(error) });
  }
}).listen(PORT, HOST, () => console.log(`runner: http://${HOST}:${PORT} (동시 실행 ${CONCURRENCY}개)`));
