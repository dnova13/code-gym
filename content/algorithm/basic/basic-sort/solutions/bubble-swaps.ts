import { readFileSync } from "node:fs";

function countSwaps(a: number[]): number {
  // <solve> return -1;
  let swaps = 0;
  for (let end = a.length - 1; end > 0; end--) {
    for (let i = 0; i < ⟦end⟧; i++) {
      if (⟦a[i] > a[i + 1]⟧) {
        [a[i], a[i + 1]] = ⟦[a[i + 1], a[i]]⟧;
        swaps++;
      }
    }
  }
  return swaps;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const a = Array.from({ length: n }, next);
console.log(countSwaps(a));
