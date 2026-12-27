import { readFileSync } from "node:fs";

function firstExtra(n: number, cables: number[][]): number {
  // <solve> return -1;
  const parent = Array.from({ length: n }, (_, i) => i);
  function find(x: number): number {
    while (parent[x] !== x) {
      parent[x] = ⟦parent[parent[x]]⟧;
      x = parent[x];
    }
    return ⟦x⟧;
  }
  for (const [i, cable] of cables.entries()) {
    const [a, b] = [find(cable[0]), ⟦find(cable[1])⟧];
    if (⟦a === b⟧) return ⟦i + 1⟧; // 이미 이어져 있다
    ⟦parent[a] = b⟧;
  }
  return 0;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const m = next();
const cables = Array.from({ length: m }, () => Array.from({ length: 2 }, next));
console.log(firstExtra(n, cables));
