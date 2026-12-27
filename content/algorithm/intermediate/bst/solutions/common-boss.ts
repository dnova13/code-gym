import { readFileSync } from "node:fs";

function commonBoss(x: number, y: number, nodes: number[][]): number {
  // <solve> return -1;
  let now = ⟦1⟧;
  while (true) {
    const [value, left, right] = nodes[now - 1];
    if (⟦x < value && y < value⟧) now = ⟦left⟧; // 둘 다 왼쪽에 있다
    else if (⟦x > value && y > value⟧) now = right; // 둘 다 오른쪽에 있다
    else return ⟦value⟧; // 여기서 갈라진다
  }
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const x = next();
const y = next();
const nodes = Array.from({ length: n }, () => Array.from({ length: 3 }, next));
console.log(commonBoss(x, y, nodes));
