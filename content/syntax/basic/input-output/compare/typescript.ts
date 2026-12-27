import { readFileSync } from "node:fs";

process.stdout.write("한 줄에 ");
console.log("이어서");
console.log(`${String(42).padStart(5)}|${String(42).padStart(5, "0")}|${(3.14159).toFixed(2)}|`);

const text: string = readFileSync(0, "utf8"); // 0번이 표준 입력이다
const lines: string[] = text.trim().split("\n");
console.log("읽은 줄:", lines[0] || "(입력 없음)");
