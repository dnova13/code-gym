  // 될 때마다 답을 적어 두고 더 작은 쪽을 찾는다
  let lo = Math.max(...pages);
  let hi = pages.reduce((a, b) => a + b, 0);
  let best = hi;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (daysNeeded(pages, mid) <= d) {
      best = mid;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  return best;
