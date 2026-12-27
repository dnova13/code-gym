import { readFileSync } from "node:fs";

function countPairs(target: number, a: number[]): number {
  // <solve> return -1;
  const seen = new ⟦Map⟧<number, number>();
  let count = 0;
  for (const x of a) {
    count += seen.get(⟦target - x⟧) ?? 0;
    seen.⟦set⟧(x, (seen.get(x) ?? 0) + 1);
  }
  return count;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const target = next();
const a = Array.from({ length: n }, next);
console.log(countPairs(target, a));
