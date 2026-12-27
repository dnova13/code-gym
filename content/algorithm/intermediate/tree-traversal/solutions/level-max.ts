import { readFileSync } from "node:fs";

function levelMax(tree: number[][]): number[] {
  // <solve> return [];
  const best: number[] = [];
  let level = [⟦0⟧];
  while (level.length > 0) {
    let top = 0;
    const next: number[] = []; // 다음 층
    for (const at of ⟦level⟧) {
      const [value, left, right] = tree[at];
      top = Math.max(top, value);
      if (left !== -1) ⟦next.push(left)⟧;
      if (right !== -1) next.push(right);
    }
    best.push(top);
    level = ⟦next⟧;
  }
  return best;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const tree = Array.from({ length: n }, () => Array.from({ length: 3 }, next));
console.log(levelMax(tree).join(" "));
