import { readFileSync } from "node:fs";

function canSplit(n: number, edges: number[][]): boolean {
  // <solve> return false;
  const near: number[][] = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    near[a].push(b);
    near[b].push(a);
  }
  const team: number[] = Array(n).fill(0); // 0: 아직, 1과 -1: 두 팀
  for (let start = 0; start < n; start++) {
    if (team[start] !== 0) continue;
    team[start] = 1;
    const queue = [start];
    for (const at of queue) {
      for (const to of near[at]) {
        if (⟦team[to] === team[at]⟧) return false;
        if (team[to] === ⟦0⟧) {
          team[to] = ⟦-team[at]⟧;
          queue.push(to);
        }
      }
    }
  }
  return ⟦true⟧;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const m = next();
const edges = Array.from({ length: m }, () => Array.from({ length: 2 }, next));
console.log(canSplit(n, edges) ? "yes" : "no");
