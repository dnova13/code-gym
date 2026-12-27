import { readFileSync } from "node:fs";

function shortestSpan(target: number, a: number[]): number {
  // <solve> return -1;
  let [l, sum, best] = [0, 0, Infinity];
  for (let r = 0; r < a.length; r++) {
    sum += ⟦a[r]⟧;
    while (⟦sum >= target⟧) {
      best = Math.min(best, ⟦r - l + 1⟧);
      sum -= ⟦a[l++]⟧;
    }
  }
  return best === Infinity ? 0 : best;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const target = next();
const a = Array.from({ length: n }, next);
console.log(shortestSpan(target, a));
