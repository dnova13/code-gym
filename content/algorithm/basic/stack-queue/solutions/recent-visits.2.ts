  // 줄어들지 않는 수이므로 시작 위치를 이분 탐색으로 찾는다
  const counts: number[] = [];
  for (let i = 0; i < times.length; i++) {
    let lo = 0;
    let hi = i;
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (times[mid] < times[i] - span) lo = mid + 1;
      else hi = mid;
    }
    counts.push(i - lo + 1);
  }
  return counts;
