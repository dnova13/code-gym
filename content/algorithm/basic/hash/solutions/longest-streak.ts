import { readFileSync } from "node:fs";

function longestStreak(days: number[]): number {
  // <solve> return -1;
  const set = new Set(⟦days⟧);
  let best = 0;
  for (const day of set) {
    if (set.has(⟦day - 1⟧)) continue; // 시작하는 날에서만 센다
    let end = day;
    while (set.has(⟦end + 1⟧)) end++;
    best = Math.max(best, end - day + 1);
  }
  return best;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const days = Array.from({ length: n }, next);
console.log(longestStreak(days));
