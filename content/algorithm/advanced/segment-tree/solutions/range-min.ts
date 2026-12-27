import { readFileSync } from "node:fs";

function answerAll(a: number[], queries: number[][]): number[] {
  // <solve> return [];
  const n = a.length;
  const tree = [...new Array<number>(n).fill(0), ...a]; // n번부터가 원래 값, i번은 2i와 2i+1 중 작은 값
  for (let i = n - 1; i > 0; i--) tree[i] = Math.min(tree[2 * i], tree[2 * i + 1]);
  const answers: number[] = [];
  for (const [kind, x, y] of queries) {
    if (kind === 1) {
      let i = ⟦n + x - 1⟧;
      tree[i] = y;
      while (⟦i > 1⟧) { // 위로 올라가며 다시 고른다
        i >>= 1;
        tree[i] = ⟦Math.min(tree[2 * i], tree[2 * i + 1])⟧;
      }
      continue;
    }
    let best = ⟦Infinity⟧;
    for (let l = n + x - 1, r = n + y; l < r; l >>= 1, r >>= 1) { // l은 넣고 r은 뺀 구간
      if (⟦l % 2 === 1⟧) best = Math.min(best, tree[l++]);
      if (r % 2 === 1) best = Math.min(best, tree[--r]);
    }
    answers.push(best);
  }
  return answers;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const q = next();
const a = Array.from({ length: n }, next);
const queries = Array.from({ length: q }, () => Array.from({ length: 3 }, next));
console.log(answerAll(a, queries).join(" "));
