import { readFileSync } from "node:fs";

function joinCost(n: number, k: number, cables: number[][]): number {
  // <solve> return -1;
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  const find = (x: number): number => { // 무리의 대표
    while (parent[x] !== x) x = parent[x] = parent[parent[x]];
    return x;
  };
  cables.sort((x, y) => ⟦x[2] - y[2]⟧); // 싼 줄부터
  let [groups, total] = [n, 0];
  for (const [from, to, cost] of cables) {
    if (⟦groups === k⟧) break; // 무리가 k개가 되면 멈춘다
    const [a, b] = [find(from), find(to)];
    if (⟦a === b⟧) continue; // 이미 이어졌다
    parent[a] = b;
    total += ⟦cost⟧;
    ⟦groups--⟧;
  }
  return total;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const m = next();
const k = next();
const cables = Array.from({ length: m }, () => Array.from({ length: 3 }, next));
console.log(joinCost(n, k, cables));
