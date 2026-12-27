import { readFileSync } from "node:fs";

function happyKids(want: number[], size: number[]): number {
  // <solve> return -1;
  want.sort(⟦(a, b) => a - b⟧); // 그냥 sort()는 글자 순서라 10이 9보다 앞에 온다
  size.sort((a, b) => a - b);
  let kid = 0;
  for (const cookie of size) { // 작은 과자부터
    if (⟦kid < want.length⟧ && ⟦cookie >= want[kid]⟧) ⟦kid++⟧; // 모자라면 이 과자는 버린다
  }
  return kid;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const m = next();
const want = Array.from({ length: n }, next);
const size = Array.from({ length: m }, next);
console.log(happyKids(want, size));
