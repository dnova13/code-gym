import { readFileSync } from "node:fs";

function meetingTown(n: number, roads: number[][]): number[] {
  // <solve> return [];
  const d = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 0 : ⟦Infinity⟧)));
  for (const [a, b, time] of roads) d[a][b] = d[b][a] = ⟦Math.min(d[a][b], time)⟧;
  for (let ⟦k⟧ = 0; k < n; k++) { // 거쳐 가는 마을이 맨 바깥
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) d[i][j] = Math.min(d[i][j], ⟦d[i][k] + d[k][j]⟧);
    }
  }
  const worst = d.map((row) => ⟦Math.max(...row)⟧);
  const best = ⟦Math.min(...worst)⟧;
  return [worst.indexOf(best), best];
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const m = next();
const roads = Array.from({ length: m }, () => Array.from({ length: 3 }, next));
console.log(meetingTown(n, roads).join(" "));
