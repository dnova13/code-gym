import { readFileSync } from "node:fs";

function countQueens(n: number): number {
  // <solve> return -1;
  const column = new Set<number>(); // 쓰고 있는 칸
  const sum = new Set<number>(); // 줄 + 칸이 같은 대각선
  const diff = new Set<number>(); // 줄 - 칸이 같은 대각선
  function place(row: number): number {
    if (row === n) return ⟦1⟧;
    let count = 0;
    for (let x = 0; x < n; x++) {
      if (column.has(x) || ⟦sum.has(row + x)⟧ || diff.has(row - x)) continue;
      column.add(x), sum.add(row + x), diff.add(row - x);
      count += ⟦place(row + 1)⟧;
      column.⟦delete⟧(x), sum.delete(row + x), diff.delete(row - x);
    }
    return count;
  }
  return place(0);
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
console.log(countQueens(n));
