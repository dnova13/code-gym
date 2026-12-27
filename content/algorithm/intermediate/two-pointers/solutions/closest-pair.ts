import { readFileSync } from "node:fs";

function closestPair(a: number[]): number {
  // <solve> return -1;
  a.sort(⟦(x, y) => x - y⟧);
  let [l, r, best] = [0, ⟦a.length - 1⟧, Infinity];
  while (l < r) {
    const sum = a[l] + a[r];
    best = Math.min(best, Math.abs(sum));
    if (⟦sum > 0⟧) r--;
    else l++;
  }
  return best;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const a = Array.from({ length: n }, next);
console.log(closestPair(a));
