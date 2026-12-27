// .env의 비어 있는 비밀값을 랜덤으로 채운다. 이미 적힌 값은 건드리지 않고, 만든 값은 화면에 찍지 않는다
import { randomBytes } from "node:crypto";
import { chmodSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const file = path.join(root, ".env");
const secrets = { RUNNER_TOKEN: () => randomBytes(32).toString("hex"), ADMIN_INITIAL_PASSWORD: () => randomBytes(18).toString("base64url") };

let text = readFileSync(existsSync(file) ? file : path.join(root, ".env.example"), "utf8");
const made = [];
for (const [name, create] of Object.entries(secrets)) {
  const line = new RegExp(`^${name}=(.*)$`, "m");
  if (line.exec(text)?.[1].trim()) continue;
  const next = `${name}=${create()}`;
  text = line.test(text) ? text.replace(line, next) : `${text.trimEnd()}\n${next}\n`;
  made.push(name);
}
writeFileSync(file, text, { mode: 0o600 });
chmodSync(file, 0o600);
console.log(made.length ? `.env에 랜덤값을 넣었습니다: ${made.join(", ")}` : ".env에 이미 값이 있어 그대로 두었습니다.");
