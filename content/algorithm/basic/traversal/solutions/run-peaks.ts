import { readFileSync } from "node:fs";

function countPeaks(a: number[]): number {
  // <solve> return -1;
  let count = 0;
  for (let i = ⟦1⟧; i < ⟦a.length - 1⟧; i++) { // 양쪽 끝은 이웃이 하나라 뺀다
    if (⟦a[i - 1] < a[i] && a[i] > a[i + 1]⟧) count++;
  }
  return count;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const a = Array.from({ length: n }, next);
console.log(countPeaks(a));
