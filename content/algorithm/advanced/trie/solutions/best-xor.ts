import { readFileSync } from "node:fs";

function bestXor(a: number[]): number {
  // <solve> return -1;
  const next = new Int32Array(2 * (30 * a.length + 1)); // next[2 * 노드 + 비트]: 아래 노드의 번호. 0은 없음
  let [size, best] = [1, 0];
  for (const x of a) {
    let node = 0;
    for (let bit = ⟦29⟧; bit >= 0; bit--) { // 넣기
      const at = 2 * node + ((x >> bit) & 1);
      if (next[at] === 0) next[at] = ⟦size++⟧;
      node = next[at];
    }
    node = 0;
    let value = 0;
    for (let bit = 29; bit >= 0; bit--) { // 다른 비트 쪽으로 내려가기
      const mine = (x >> bit) & 1;
      const other = next[2 * node + ⟦(1 - mine)⟧];
      if (other !== 0) value |= ⟦1 << bit⟧;
      node = other !== 0 ? other : ⟦next[2 * node + mine]⟧;
    }
    best = Math.max(best, value);
  }
  return best;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const a = Array.from({ length: n }, next);
console.log(bestXor(a));
