import { readFileSync } from "node:fs";

/** 하루 최대 limit쪽일 때 걸리는 날짜 */
function daysNeeded(pages: number[], limit: number): number {
  let days = 1;
  let today = 0;
  for (const p of pages) {
    if (today + p > limit) {
      days++;
      today = 0;
    }
    today += p;
  }
  return days;
}

function smallestLimit(pages: number[], d: number): number {
  // <solve> return 0;
  let lo = ⟦pages.reduce((a, b) => Math.max(a, b), 0)⟧;
  let hi = pages.reduce((a, b) => a + b, 0);
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (⟦daysNeeded(pages, mid) <= d⟧) hi = mid;
    else lo = ⟦mid + 1⟧;
  }
  return lo;
  // <end>
}

const [, d, ...pages] = readFileSync(0, "utf8").trim().split(/\s+/).map(Number);
console.log(smallestLimit(pages, d));
