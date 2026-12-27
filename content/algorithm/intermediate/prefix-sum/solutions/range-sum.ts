import { readFileSync } from "node:fs";

function rangeSums(a: number[], queries: number[][]): number[] {
  // <solve> return [];
  const sums = [⟦0⟧];
  for (const x of a) sums.push(⟦sums[sums.length - 1] + x⟧);
  return queries.map(([l, r]) => ⟦sums[r] - sums[l - 1]⟧);
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const q = next();
const a = Array.from({ length: n }, next);
const queries = Array.from({ length: q }, () => Array.from({ length: 2 }, next));
console.log(rangeSums(a, queries).join("\n"));
