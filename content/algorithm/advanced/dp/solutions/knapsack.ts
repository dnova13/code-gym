import { readFileSync } from "node:fs";

function pack(limit: number, items: number[][]): number {
  // <solve> return -1;
  const best: number[] = Array(limit + 1).fill(0); // best[w]: 무게 w까지 담을 때의 가장 큰 가치
  for (const [weight, value] of items) {
    for (let w = ⟦limit⟧; w >= weight; ⟦w--⟧) { // 큰 쪽부터 채워야 한 번만 담는다
      best[w] = Math.max(⟦best[w]⟧, ⟦best[w - weight] + value⟧);
    }
  }
  return best[⟦limit⟧];
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const limit = next();
const items = Array.from({ length: n }, () => Array.from({ length: 2 }, next));
console.log(pack(limit, items));
