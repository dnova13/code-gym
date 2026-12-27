import { readFileSync } from "node:fs";

function minSemesters(n: number, rules: number[][]): number {
  // <solve> return -1;
  const waiting: number[][] = Array.from({ length: n }, () => []);
  const left: number[] = Array(n).fill(0); // 앞에 남은 과목 수
  for (const [a, b] of rules) {
    waiting[a].push(⟦b⟧);
    left[⟦b⟧]++;
  }
  let now = [...left.keys()].filter((i) => ⟦left[i] === 0⟧); // 이번 학기에 듣는 과목
  let [count, done] = [0, 0];
  while (now.length > 0) {
    count++;
    done += ⟦now.length⟧;
    now = now.flatMap((at) => waiting[at].filter((b) => ⟦--left[b] === 0⟧)); // 다음 학기
  }
  return ⟦done === n⟧ ? count : -1;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const m = next();
const rules = Array.from({ length: m }, () => Array.from({ length: 2 }, next));
console.log(minSemesters(n, rules));
