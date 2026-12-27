import { readFileSync } from "node:fs";

function longestGrowth(a: number[]): number {
  // <solve> return -1;
  const tail: number[] = []; // tail[k]: 길이 k+1로 고른 것들의 끝값 중 가장 작은 값
  for (const x of a) {
    let [low, high] = [0, tail.length];
    while (low < high) { // x 이상인 첫 자리를 이분 탐색으로 찾는다
      const mid = (low + high) >> 1;
      if (⟦tail[mid] < x⟧) low = ⟦mid + 1⟧;
      else high = ⟦mid⟧;
    }
    ⟦tail[low] = x⟧; // 끝값을 더 작게 바꾸거나, 맨 뒤에 붙인다
  }
  return tail.length;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const a = Array.from({ length: n }, next);
console.log(longestGrowth(a));
