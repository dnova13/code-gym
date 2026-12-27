import { readFileSync } from "node:fs";

function countDivisors(x: number): number {
  // <solve> return -1;
  let count = 0;
  for (let d = 1; ⟦d * d <= x⟧; d++) {
    if (x % d === 0) {
      count += ⟦d * d === x⟧ ? 1 : ⟦2⟧;
    }
  }
  return count;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const x = next();
console.log(countDivisors(x));
