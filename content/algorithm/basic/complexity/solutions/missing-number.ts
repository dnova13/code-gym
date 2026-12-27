import { readFileSync } from "node:fs";

function missingNumber(a: number[]): number {
  // <solve> return -1;
  const last = a.length + 1;
  let sum = ⟦(last * (last + 1)) / 2⟧; // 1부터 last까지의 합
  for (const x of a) sum ⟦-=⟧ x;
  return sum;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const a = Array.from({ length: n }, next);
console.log(missingNumber(a));
