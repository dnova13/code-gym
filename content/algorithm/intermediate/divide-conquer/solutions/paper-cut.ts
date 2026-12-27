import { readFileSync } from "node:fs";

function countPapers(n: number, g: number[][]): number[] {
  // <solve> return [];
  const count = [0, 0];
  function cut(y: number, x: number, size: number): void {
    const color = g[y][x];
    const rows = g.slice(y, y + size);
    if (rows.every((row) => row.slice(x, x + size).every((v) => ⟦v === color⟧))) {
      ⟦count[color]++⟧;
      return;
    }
    const half = ⟦size / 2⟧;
    for (const ny of [y, ⟦y + half⟧]) {
      for (const nx of [x, x + half]) cut(ny, nx, half);
    }
  }
  cut(0, 0, n);
  return count;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const g = Array.from({ length: n }, () => Array.from({ length: n }, next));
console.log(countPapers(n, g).join(" "));
