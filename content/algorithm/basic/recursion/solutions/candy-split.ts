import { readFileSync } from "node:fs";

function countSplits(n: number, k: number): number {
  // <solve> return -1;
  if (n === 0) return ⟦1⟧; // 딱 맞게 나눴다
  if (⟦n < 0 || k === 0⟧) return 0; // 넘쳤거나 쓸 수 있는 크기가 없다
  // k개짜리를 하나 만드는 경우 + 이제 안 만드는 경우
  return ⟦countSplits(n - k, k)⟧ + ⟦countSplits(n, k - 1)⟧;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const k = next();
console.log(countSplits(n, k));
