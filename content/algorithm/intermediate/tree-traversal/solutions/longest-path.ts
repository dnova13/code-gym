import { readFileSync } from "node:fs";

function longestPath(tree: number[][]): number {
  // <solve> return -1;
  let best = 0;
  function height(node: number): number { // 아래로 가장 긴 길의 노드 수
    if (node === -1) return ⟦0⟧;
    const left = height(tree[node][0]);
    const right = height(tree[node][1]);
    best = Math.max(best, ⟦left + right⟧);
    return ⟦1 + Math.max(left, right)⟧;
  }
  height(0);
  return ⟦best⟧;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const tree = Array.from({ length: n }, () => Array.from({ length: 2 }, next));
console.log(longestPath(tree));
