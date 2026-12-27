import { readFileSync } from "node:fs";

function recentVisits(span: number, times: number[]): number[] {
  // <solve> return [];
  let head = 0; // times가 곧 큐이고, head가 맨 앞이다
  return times.map((t, i) => {
    while (times[head] < ⟦t - span⟧) ⟦head++⟧;
    return ⟦i - head + 1⟧;
  });
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const span = next();
const times = Array.from({ length: n }, next);
console.log(recentVisits(span, times).join(" "));
