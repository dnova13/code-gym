import { readFileSync } from "node:fs";

function addRanges(n: number, gifts: number[][]): number[] {
  // <solve> return [];
  const diff = new Array<number>(n + 1).fill(0); // diff[i]: 바로 앞 칸보다 얼마나 늘었나
  for (const [left, right, value] of gifts) {
    diff[left - 1] ⟦+=⟧ value;
    diff[⟦right⟧] ⟦-=⟧ value; // 구간이 끝난 다음 칸에서 되돌린다
  }
  for (let i = 1; i < n; i++) diff[i] += ⟦diff[i - 1]⟧;
  return diff.slice(0, n);
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const q = next();
const gifts = Array.from({ length: q }, () => Array.from({ length: 3 }, next));
console.log(addRanges(n, gifts).join(" "));
