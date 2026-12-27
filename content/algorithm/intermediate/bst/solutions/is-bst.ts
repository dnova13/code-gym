import { readFileSync } from "node:fs";

function isSearchTree(nodes: number[][]): boolean {
  // <solve> return false;
  const stack: number[] = [];
  let [before, now] = [-Infinity, 1]; // before: 바로 앞에 본 값
  while (now !== 0 || stack.length > 0) {
    while (now !== 0) { // 왼쪽 끝까지 내려가며 쌓는다
      stack.push(now);
      now = ⟦nodes[now - 1][1]⟧;
    }
    const [value, , right] = nodes[stack.pop()! - 1];
    if (⟦value <= before⟧) return false; // 왼쪽 → 나 → 오른쪽 순서로 늘 커져야 한다
    before = ⟦value⟧;
    now = ⟦right⟧;
  }
  return true;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const nodes = Array.from({ length: n }, () => Array.from({ length: 3 }, next));
console.log(isSearchTree(nodes) ? "yes" : "no");
