import { readFileSync } from "node:fs";

function ranking(rows: number[][]): number[] {
  // <solve> return [];
  return rows
    .map((_, i) => i + 1)
    .⟦sort⟧((a, b) => {
      const [x, y] = [rows[a - 1], rows[b - 1]];
      return ⟦y[0] - x[0]⟧ || ⟦x[1] - y[1]⟧ || a - b;
    });
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const rows = Array.from({ length: n }, () => Array.from({ length: 2 }, next));
console.log(ranking(rows).join(" "));
