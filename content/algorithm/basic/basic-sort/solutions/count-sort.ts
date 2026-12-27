import { readFileSync } from "node:fs";

function sortScores(a: number[]): number[] {
  // <solve> return [];
  const count = new Array<number>(⟦101⟧).fill(0); // count[점수]: 그 점수가 몇 번 나왔나
  for (const x of a) ⟦count[x]++⟧;
  const sorted: number[] = [];
  count.forEach((times, score) => {
    for (let k = 0; k < ⟦times⟧; k++) sorted.push(⟦score⟧);
  });
  return sorted;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const a = Array.from({ length: n }, next);
console.log(sortScores(a).join(" "));
