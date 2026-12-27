import { readFileSync } from "node:fs";

function treeDepth(a: number[]): number {
  // <solve> return -1;
  const child = a.map(() => [0, 0]); // child[i]: i번째 값의 왼쪽과 오른쪽. 0은 없음
  let deepest = 1;
  for (let i = 1; i < a.length; i++) {
    let [at, depth] = [0, 2]; // 맨 위는 늘 처음 넣은 값
    while (true) {
      const side = ⟦a[i] < a[at]⟧ ? 0 : 1; // 0은 왼쪽, 1은 오른쪽
      if (child[at][side] === ⟦0⟧) {
        child[at][side] = ⟦i⟧; // 빈자리를 만났다
        break;
      }
      at = ⟦child[at][side]⟧;
      depth++;
    }
    deepest = Math.max(deepest, depth);
  }
  return deepest;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const a = Array.from({ length: n }, next);
console.log(treeDepth(a));
