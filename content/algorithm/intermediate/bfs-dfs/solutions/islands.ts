import { readFileSync } from "node:fs";

function countIslands(h: number, w: number, g: number[][]): number {
  // <solve> return -1;
  let count = 0;
  for (let start = 0; start < h * w; start++) {
    const [sy, sx] = [Math.floor(start / w), start % w];
    if (g[sy][sx] === 0) continue;
    ⟦count++⟧;
    g[sy][sx] = 0; // 들른 땅은 바다로 바꾼다
    const stack = [[sy, sx]];
    while (⟦stack.length > 0⟧) {
      const [y, x] = stack.⟦pop()⟧!;
      for (const [ny, nx] of [[y, x + 1], [y + 1, x], [y, x - 1], [y - 1, x]]) {
        if (g[ny]?.[nx] !== 1) continue; // 표 밖이면 undefined
        g[ny][nx] = ⟦0⟧;
        stack.push([ny, nx]);
      }
    }
  }
  return count;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const h = next();
const w = next();
const g = Array.from({ length: h }, () => Array.from({ length: w }, next));
console.log(countIslands(h, w, g));
