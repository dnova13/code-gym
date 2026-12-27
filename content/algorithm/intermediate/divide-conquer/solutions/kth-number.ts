import { readFileSync } from "node:fs";

function kthNumber(k: number, a: number[]): number {
  // <solve> return -1;
  let [left, right] = [0, a.length - 1];
  const target = ⟦k - 1⟧; // 0부터 세는 자리
  while (left < right) {
    const pivot = a[(left + right) >> 1];
    let [i, j] = [left, right];
    while (i <= j) { // 기준보다 작은 것은 왼쪽, 큰 것은 오른쪽으로
      while (a[i] < pivot) i++;
      while (⟦a[j] > pivot⟧) j--;
      if (i <= j) {
        [a[i], a[j]] = ⟦[a[j], a[i]]⟧;
        i++;
        j--;
      }
    }
    if (target <= j) ⟦right = j⟧; // 답이 있는 쪽만 남긴다
    else if (target >= i) ⟦left = i⟧;
    else break; // 기준과 같은 값들 사이
  }
  return a[target];
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const k = next();
const a = Array.from({ length: n }, next);
console.log(kthNumber(k, a));
