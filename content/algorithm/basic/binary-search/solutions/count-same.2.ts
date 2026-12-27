  // 될 때마다 답을 적어 두고 더 앞을 찾는다
  let lo = 0;
  let hi = nums.length - 1;
  let first = nums.length;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (nums[mid] >= target) {
      first = mid;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  return first;
