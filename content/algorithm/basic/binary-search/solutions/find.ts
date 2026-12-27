import { readFileSync } from "node:fs";

function find(nums: number[], target: number): number {
  // <solve> return -1;
  let lo = 0;
  let hi = nums.length - 1;
  while (⟦lo <= hi⟧) {
    const mid = Math.floor((lo + hi) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = ⟦mid + 1⟧;
    else hi = ⟦mid - 1⟧;
  }
  return -1;
  // <end>
}

const data = readFileSync(0, "utf8").trim().split(/\s+/).map(Number);
const n = data[0];
const nums = data.slice(2, 2 + n);
console.log(data.slice(2 + n).map((t) => find(nums, t)).join("\n"));
