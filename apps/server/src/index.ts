import { buildApp } from "./app.ts";
import { ensureAdmin } from "./auth.ts";
import { config } from "./config.ts";
import { loadContent } from "./content.ts";
import { openDb } from "./db.ts";
import { remoteRunner } from "./runner.ts";

const db = openDb(config.dbPath);
if (await ensureAdmin(db, config.adminInitialPassword)) {
  console.log("첫 관리자 계정 admin을 만들었습니다. 첫 비밀번호는 .env의 ADMIN_INITIAL_PASSWORD입니다.");
}
const content = await loadContent();
const app = await buildApp({ db, content, runner: remoteRunner });
await app.listen({ port: config.port, host: config.host });
const ready = content.topics.filter((t) => t.ready);
console.log(`server: http://${config.host}:${config.port} (주제 ${ready.length}/${content.topics.length}, 문제 ${ready.flatMap((t) => t.problems).length}개)`);
