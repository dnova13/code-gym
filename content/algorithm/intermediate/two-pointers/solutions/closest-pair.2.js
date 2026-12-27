  // 0에서 가까운 순서로 늘어놓으면 답은 이웃한 두 수다
  a.sort((x, y) => Math.abs(x) - Math.abs(y));
  let best = Infinity;
  for (let i = 1; i < a.length; i++) {
    best = Math.min(best, Math.abs(a[i - 1] + a[i]));
  }
  return best;
