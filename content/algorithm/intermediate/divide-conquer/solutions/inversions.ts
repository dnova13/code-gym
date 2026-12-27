import { readFileSync } from "node:fs";

function countInversions(a: number[]): number {
  // <solve> return -1;
  const temp: number[] = Array(a.length).fill(0);
  function sort(from: number, to: number): number { // from 이상 to 미만을 정렬하고 뒤바뀐 짝을 센다
    if (to - from <= 1) return ⟦0⟧;
    const mid = (from + to) >> 1;
    let count = sort(from, mid) + ⟦sort(mid, to)⟧;
    let [i, j] = [from, mid];
    for (let k = from; k < to; k++) {
      if (j === to || (i < mid && ⟦a[i] <= a[j]⟧)) temp[k] = a[i++];
      else {
        temp[k] = a[j++];
        count += ⟦mid - i⟧; // 왼쪽에 남은 것이 모두 더 크다
      }
    }
    for (let k = from; k < to; k++) a[k] = temp[k];
    return count;
  }
  return sort(0, a.length);
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const a = Array.from({ length: n }, next);
console.log(countInversions(a));
