import { readFileSync } from "node:fs";

function sameClub(n: number, events: number[][]): number[] {
  // <solve> return [];
  const parent = Array.from({ length: n }, (_, i) => ⟦i⟧);
  function find(x: number): number { // 모임의 대표
    while (⟦parent[x] !== x⟧) {
      parent[x] = ⟦parent[parent[x]]⟧;
      x = parent[x];
    }
    return x;
  }
  const out: number[] = [];
  for (const [kind, a, b] of events) {
    if (kind === 0) parent[⟦find(a)⟧] = ⟦find(b)⟧;
    else out.push(⟦find(a) === find(b)⟧ ? 1 : 0);
  }
  return out;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const q = next();
const events = Array.from({ length: q }, () => Array.from({ length: 3 }, next));
console.log(sameClub(n, events).join("\n"));
