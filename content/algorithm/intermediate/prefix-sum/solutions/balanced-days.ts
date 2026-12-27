import { readFileSync } from "node:fs";

function longestBalanced(days: number[]): number {
  // <solve> return -1;
  const first = new Map([[⟦0, 0⟧]]); // 합이 처음 나온 자리
  let [sum, best] = [0, 0];
  days.forEach((day, i) => {
    sum += day === 1 ? 1 : ⟦-1⟧;
    const start = first.get(sum);
    if (start === undefined) first.set(sum, ⟦i + 1⟧);
    else best = Math.max(best, ⟦i + 1 - start⟧);
  });
  return best;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const days = Array.from({ length: n }, next);
console.log(longestBalanced(days));
