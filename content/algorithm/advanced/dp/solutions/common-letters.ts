import { readFileSync } from "node:fs";

function commonLength(a: string, b: string): number {
  // <solve> return -1;
  const len = Array.from({ length: a.length + 1 }, () => Array<number>(b.length + 1).fill(0));
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      len[i][j] = ⟦a[i - 1] === b[j - 1]⟧
        ? ⟦len[i - 1][j - 1] + 1⟧
        : Math.max(⟦len[i - 1][j]⟧, len[i][j - 1]);
    }
  }
  return ⟦len[a.length][b.length]⟧;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const a = input[at++];
const b = input[at++];
console.log(commonLength(a, b));
