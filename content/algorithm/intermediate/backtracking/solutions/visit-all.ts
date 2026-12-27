import { readFileSync } from "node:fs";

function countWalks(grid: string[]): number {
  // <solve> return -1;
  const open = grid.map((row) => [...row].map((c) => c === "."));
  const empty = open.flat().filter(Boolean).length;
  const walk = (y: number, x: number, left: number): number => { // left: 남은 칸 수
    if (!open[y]?.[x]) return 0; // 밖이거나 막힌 칸
    if (⟦left === 1⟧) return 1; // 마지막 칸에 섰다
    open[y][x] = ⟦false⟧; // 밟은 칸을 막고
    const ways = walk(y + 1, x, left - 1) + walk(y - 1, x, left - 1) + walk(y, x + 1, left - 1) + walk(y, x - 1, left - 1);
    open[y][x] = ⟦true⟧; // 돌아가기 전에 되돌린다
    return ways;
  };
  return walk(0, 0, ⟦empty⟧);
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const h = next();
const w = next();
const grid = Array.from({ length: h }, () => input[at++]);
console.log(countWalks(grid));
