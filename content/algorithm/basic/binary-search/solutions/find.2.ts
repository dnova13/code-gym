  // 끝을 포함하지 않는 범위로 target 이상이 처음 나오는 자리를 찾는다
  let lo = 0;
  let hi = nums.length;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return nums[lo] === target ? lo : -1;
