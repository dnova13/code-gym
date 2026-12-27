import { readFileSync } from "node:fs";

/** target 이상이 처음 나오는 위치 */
function lowerBound(nums: number[], target: number): number {
  // <solve> return 0;
  let lo = 0;
  let hi = nums.length;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (⟦nums[mid] < target⟧) lo = mid + 1;
    else hi = ⟦mid⟧;
  }
  return lo;
  // <end>
}

const data = readFileSync(0, "utf8").trim().split(/\s+/).map(Number);
const n = data[0];
const nums = data.slice(2, 2 + n);
const counts = data.slice(2 + n).map((x) => lowerBound(nums, ⟦x + 1⟧) - lowerBound(nums, x));
console.log(counts.join("\n"));
