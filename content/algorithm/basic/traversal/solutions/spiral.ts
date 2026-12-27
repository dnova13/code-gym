import { readFileSync } from "node:fs";

function spiral(h: number, w: number, g: number[][]): number[] {
  // <solve> return [];
  const out: number[] = [];
  let [top, bottom, left, right] = [0, h - 1, 0, w - 1];
  while (⟦top <= bottom && left <= right⟧) {
    for (let x = left; x <= right; x++) out.push(g[top][x]);
    ⟦top++⟧;
    for (let y = top; y <= bottom; y++) out.push(g[y][⟦right⟧]);
    right--;
    if (⟦top <= bottom⟧) for (let x = right; x >= left; x--) out.push(g[bottom][x]);
    bottom--;
    if (left <= right) for (let y = bottom; y >= ⟦top⟧; y--) out.push(g[y][left]);
    left++;
  }
  return out;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const h = next();
const w = next();
const g = Array.from({ length: h }, () => Array.from({ length: w }, next));
console.log(spiral(h, w, g).join(" "));
