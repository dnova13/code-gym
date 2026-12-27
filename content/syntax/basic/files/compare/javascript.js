import { appendFileSync, existsSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { open } from "node:fs/promises";

writeFileSync("memo.txt", "우유\n빵\n"); // 새로 쓰기. 있던 내용은 지워진다
appendFileSync("memo.txt", "사과\n"); // 뒤에 이어 쓰기

console.log(readFileSync("memo.txt", "utf8").trim()); // "utf8"이 없으면 Buffer가 온다

const file = await open("memo.txt");
for await (const line of file.readLines()) console.log("-", line); // 한 줄씩. 끝나면 닫힌다

console.log(existsSync("none.txt"));
unlinkSync("memo.txt");
