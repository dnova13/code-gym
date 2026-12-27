import { readFileSync } from "node:fs";

function maxMeetings(rows: number[][]): number {
  // <solve> return -1;
  rows.sort((a, b) => ⟦a[1] - b[1]⟧);
  let [count, free] = [0, 0]; // free: 회의실이 비는 시각
  for (const [start, end] of rows) {
    if (⟦start >= free⟧) {
      count++;
      free = ⟦end⟧;
    }
  }
  return count;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const rows = Array.from({ length: n }, () => Array.from({ length: 2 }, next));
console.log(maxMeetings(rows));
