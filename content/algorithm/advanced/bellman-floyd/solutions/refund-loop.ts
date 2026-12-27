import { readFileSync } from "node:fs";

function hasRefundLoop(n: number, roads: number[][]): boolean {
  // <solve> return false;
  const dist: number[] = Array(n).fill(⟦Infinity⟧); // Infinity에는 무엇을 더해도 Infinity라서 따로 확인하지 않아도 된다
  dist[0] = 0;
  for (let round = 0; round < ⟦n⟧; round++) { // n-1번이면 정해져야 한다. 한 번 더 해 본다
    let changed = false;
    for (const [from, to, cost] of roads) {
      if (⟦dist[from] + cost < dist[to]⟧) {
        dist[to] = dist[from] + cost;
        changed = ⟦true⟧;
      }
    }
    if (!changed) return ⟦false⟧;
  }
  return true;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const m = next();
const roads = Array.from({ length: m }, () => Array.from({ length: 3 }, next));
console.log(hasRefundLoop(n, roads) ? "yes" : "no");
