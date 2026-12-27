  // 왼쪽을 하나씩 옮기며, 모자라면 오른쪽을 늘린다
  const n = a.length;
  let r = 0;
  let total = 0;
  let best = n + 1;
  for (let l = 0; l < n; l++) {
    while (r < n && total < target) total += a[r++];
    if (total < target) break;
    best = Math.min(best, r - l);
    total -= a[l];
  }
  return best <= n ? best : 0;
