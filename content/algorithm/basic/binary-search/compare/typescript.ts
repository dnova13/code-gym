// 기본 제공이 없어서 직접 만든다
function lowerBound(nums: number[], target: number): number {
  let lo = 0;
  let hi = nums.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1; // 정수 나눗셈
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

console.log(lowerBound([1, 3, 3, 7], 3));
export {};
