import { readFileSync } from "node:fs";

function countPrimes(n: number): number {
  // <solve> return -1;
  const crossed = new Uint8Array(n + 1); // 소수가 아니라고 지운 수
  let count = 0;
  for (let p = 2; p <= n; p++) {
    if (⟦crossed[p]⟧) continue;
    ⟦count++⟧; // 여기까지 안 지워졌으면 소수다
    for (let x = ⟦p * p⟧; x <= n; x ⟦+= p⟧) crossed[x] = 1;
  }
  return count;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
console.log(countPrimes(n));
