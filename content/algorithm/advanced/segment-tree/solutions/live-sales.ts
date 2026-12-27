import { readFileSync } from "node:fs";

function liveSales(a: number[], events: number[][]): number[] {
  // <solve> return [];
  let size = 1;
  while (size < a.length) size *= 2;
  const tree: number[] = Array(2 * size).fill(0);
  a.forEach((x, i) => (tree[⟦size + i⟧] = x));
  for (let i = size - 1; i >= 1; i--) tree[i] = ⟦tree[2 * i] + tree[2 * i + 1]⟧;
  const out: number[] = [];
  for (const [kind, x, y] of events) {
    if (kind === 1) {
      let i = size + x;
      tree[i] = y;
      while (i > 1) { // 위로 올라가며 고친다
        i = ⟦i >> 1⟧;
        tree[i] = tree[2 * i] + tree[2 * i + 1];
      }
    } else {
      let sum = 0;
      for (let l = size + x, r = ⟦size + y + 1⟧; l < r; l >>= 1, r >>= 1) {
        if (⟦l % 2 === 1⟧) sum += tree[l++];
        if (r % 2 === 1) sum += tree[⟦--r⟧];
      }
      out.push(sum);
    }
  }
  return out;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const q = next();
const a = Array.from({ length: n }, next);
const events = Array.from({ length: q }, () => Array.from({ length: 3 }, next));
console.log(liveSales(a, events).join("\n"));
