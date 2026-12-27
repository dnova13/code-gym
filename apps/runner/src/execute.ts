import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import tar from "tar-stream";
import { languages, type LanguageSpec } from "./languages.ts";

export interface RunRequest {
  lang: string;
  code: string;
  /** 입력값마다 프로그램을 한 번씩 실행한다 */
  inputs: string[];
  timeoutMs: number;
}

export type RunStatus = "ok" | "error" | "timeout" | "memory";

export interface CaseResult {
  status: RunStatus;
  exitCode: number;
  stdout: string;
  stderr: string;
  timeMs: number;
}

export interface Artifact {
  type: "image" | "table";
  /** image는 base64 PNG, table은 JSON 문자열 */
  data: string;
}

export interface RunResult {
  compile: { ok: boolean; output: string };
  cases: CaseResult[];
  artifacts: Artifact[];
}

const MAX_OUTPUT_CHARS = 200_000;
const MAX_ARCHIVE_BYTES = 40 * 1024 * 1024;
const MAX_ARTIFACTS = 10;

/** 컨테이너 안에서 컴파일하고, 입력값마다 실행한 뒤 결과를 out/에 남기는 스크립트 */
function jobScript(spec: LanguageSpec, count: number, timeoutMs: number): string {
  const seconds = (ms: number) => (ms / 1000).toFixed(2);
  const compile = spec.compile
    ? `timeout -s KILL ${seconds(spec.compileTimeoutMs)} bash compile.sh > out/compile.txt 2>&1; echo $? > out/compile.code`
    : "echo 0 > out/compile.code";
  return `cd /work
mkdir -p out
ulimit -c 0
${compile}
if [ "$(cat out/compile.code)" = 0 ]; then
  ulimit -f 8192
  for i in $(seq 0 ${count - 1}); do
    start=$(date +%s%N)
    timeout -s KILL ${seconds(timeoutMs)} bash run.sh < in/$i > out/$i.out 2> out/$i.err
    code=$?
    elapsed=$(( ($(date +%s%N) - start) / 1000000 ))
    echo "$code $elapsed" > out/$i.meta
    if [ $code = 137 ]; then break; fi
  done
fi
tar cf - out 2>/dev/null
`;
}

function packInput(spec: LanguageSpec, req: RunRequest): tar.Pack {
  const pack = tar.pack();
  const add = (name: string, body: string) => pack.entry({ name, mode: 0o644 }, body);
  add(spec.file, req.code);
  if (spec.compile) add("compile.sh", `exec 2>&1\n${spec.compile}\n`);
  add("run.sh", `exec ${spec.run}\n`);
  add("job.sh", jobScript(spec, req.inputs.length, req.timeoutMs));
  req.inputs.forEach((input, i) => add(`in/${i}`, input));
  pack.finalize();
  return pack;
}

async function unpack(archive: Buffer): Promise<Map<string, Buffer>> {
  const files = new Map<string, Buffer>();
  const extract = tar.extract();
  const done = (async () => {
    for await (const entry of extract) {
      const chunks: Buffer[] = [];
      for await (const chunk of entry) chunks.push(chunk as Buffer);
      if (entry.header.type === "file") {
        files.set(entry.header.name.replace(/^(\.\/)?out\//, ""), Buffer.concat(chunks));
      }
    }
  })();
  extract.end(archive);
  await done;
  return files;
}

function clip(buffer: Buffer | undefined): string {
  const text = buffer?.toString("utf8") ?? "";
  return text.length > MAX_OUTPUT_CHARS ? `${text.slice(0, MAX_OUTPUT_CHARS)}\n… (출력이 너무 길어 잘랐습니다)` : text;
}

export async function execute(req: RunRequest): Promise<RunResult> {
  const spec = languages[req.lang];
  if (!spec) throw new Error(`지원하지 않는 언어: ${req.lang}`);

  const name = `code-gym-run-${randomUUID()}`;
  const memory = `${spec.memoryMb}m`;
  const args = [
    "run", "--rm", "-i", "--name", name,
    "--label", "code-gym=run",
    "--network", "none",
    "--memory", memory, "--memory-swap", memory,
    "--cpus", "2", "--pids-limit", "256",
    "--read-only",
    "--tmpfs", "/work:rw,exec,nosuid,nodev,size=256m,uid=10001,gid=10001",
    "--tmpfs", "/tmp:rw,exec,nosuid,nodev,size=256m,mode=1777",
    "--cap-drop", "ALL", "--security-opt", "no-new-privileges",
    "--user", "10001:10001",
    "-e", "CG_OUT=/work/out", "-e", "LC_ALL=C.UTF-8", "-e", "HOME=/tmp",
    "--entrypoint", "bash",
    spec.image,
    "-c", "tar xf - -C /work && bash /work/job.sh",
  ];

  const child = spawn("docker", args, { stdio: ["pipe", "pipe", "pipe"] });
  const kill = () => spawn("docker", ["kill", name], { stdio: "ignore" }).on("error", () => {});
  const limitMs = spec.compileTimeoutMs + req.timeoutMs * req.inputs.length + 15_000;
  let killedBy: "time" | "size" | null = null;
  const timer = setTimeout(() => {
    killedBy = "time";
    kill();
  }, limitMs);

  child.stdin.on("error", () => {}); // 컨테이너가 먼저 끝나면 EPIPE가 난다
  packInput(spec, req).pipe(child.stdin);

  const chunks: Buffer[] = [];
  let size = 0;
  child.stdout.on("data", (chunk: Buffer) => {
    size += chunk.length;
    if (size <= MAX_ARCHIVE_BYTES) chunks.push(chunk);
    else if (!killedBy) {
      killedBy = "size";
      kill();
    }
  });
  let dockerError = "";
  child.stderr.on("data", (chunk: Buffer) => {
    if (dockerError.length < 4000) dockerError += chunk.toString();
  });

  const exitCode = await new Promise<number>((resolve, reject) => {
    child.on("error", reject);
    child.on("close", (code) => resolve(code ?? -1));
  }).finally(() => clearTimeout(timer));

  if (killedBy === "size") throw new Error("실행 결과가 너무 큽니다");
  if (killedBy === "time") throw new Error("실행 시간이 너무 길어 중단했습니다");
  if (chunks.length === 0) throw new Error(`실행 컨테이너 오류(${exitCode}): ${dockerError.trim() || "메모리 초과일 수 있습니다"}`);

  const files = await unpack(Buffer.concat(chunks));
  const compileCode = Number(files.get("compile.code")?.toString() ?? 1);
  let compileOutput = clip(files.get("compile.txt"));
  if (compileCode === 137) compileOutput += "\n컴파일이 시간 또는 메모리 제한을 넘었습니다.";

  const cases: CaseResult[] = [];
  for (let i = 0; i < req.inputs.length; i++) {
    const meta = files.get(`${i}.meta`)?.toString().trim().split(" ").map(Number);
    if (!meta) break;
    const [code = 1, timeMs = 0] = meta;
    let status: RunStatus = code === 0 ? "ok" : "error";
    if (code === 137) status = timeMs >= req.timeoutMs * 0.95 ? "timeout" : "memory";
    cases.push({ status, exitCode: code, timeMs, stdout: clip(files.get(`${i}.out`)), stderr: clip(files.get(`${i}.err`)) });
  }

  const artifacts: Artifact[] = [...files.entries()]
    .filter(([file]) => /^artifact-\d+\.(png|json)$/.test(file))
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(0, MAX_ARTIFACTS)
    .map(([file, body]) =>
      file.endsWith(".png")
        ? { type: "image", data: body.toString("base64") }
        : { type: "table", data: body.toString("utf8") },
    );

  return { compile: { ok: compileCode === 0, output: compileOutput }, cases, artifacts };
}
