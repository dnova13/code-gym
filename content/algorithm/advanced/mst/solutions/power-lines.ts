import { readFileSync } from "node:fs";

function powerLines(n: number, lines: number[][]): number {
  // <solve> return -1;
  const parent = Array.from({ length: n }, (_, i) => i);
  function find(x: number): number {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  }
  lines.sort((x, y) => ⟦x[2] - y[2]⟧); // 싼 것부터
  let [total, picked] = [0, 0];
  for (const [x, y, cost] of lines) {
    const [a, b] = [find(x), find(y)];
    if (⟦a === b⟧) continue; // 이미 이어져 있다
    ⟦parent[a] = b⟧;
    total += cost;
    picked++;
  }
  return picked === ⟦n - 1⟧ ? total : -1;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const m = next();
const lines = Array.from({ length: m }, () => Array.from({ length: 3 }, next));
console.log(powerLines(n, lines));
