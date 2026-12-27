import { readFileSync } from "node:fs";

function escape(h: number, w: number, g: number[][]): number {
  // <solve> return -1;
  const dist: number[] = Array(h * w).fill(⟦-1⟧);
  dist[0] = 0;
  const queue = [0];
  for (const at of ⟦queue⟧) {
    const [y, x] = [Math.floor(at / w), at % w];
    for (const [ny, nx] of [[y, x + 1], [y + 1, x], [y, x - 1], [y - 1, x]]) {
      if (ny < 0 || ny >= h || nx < 0 || nx >= w || ⟦g[ny][nx] === 1⟧) continue;
      const to = ny * w + nx;
      if (dist[to] !== -1) continue;
      dist[to] = ⟦dist[at] + 1⟧;
      ⟦queue.push(to)⟧;
    }
  }
  return dist[h * w - 1];
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const h = next();
const w = next();
const g = Array.from({ length: h }, () => Array.from({ length: w }, next));
console.log(escape(h, w, g));
