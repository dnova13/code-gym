  // 2차원 표: best[i][w]는 앞의 i개로 무게 w까지 담을 때의 가치
  const n = items.length;
  const best = Array.from({ length: n + 1 }, () => Array<number>(limit + 1).fill(0));
  for (let i = 1; i <= n; i++) {
    const [weight, value] = items[i - 1];
    for (let w = 0; w <= limit; w++) {
      best[i][w] = best[i - 1][w];
      if (w >= weight) best[i][w] = Math.max(best[i][w], best[i - 1][w - weight] + value);
    }
  }
  return best[n][limit];
