  // 동전을 하나씩 더 쓸 수 있게 하며 표를 고친다
  const best: number[] = Array(amount + 1).fill(amount + 1);
  best[0] = 0;
  for (const c of unit) {
    for (let x = c; x <= amount; x++) {
      best[x] = Math.min(best[x], best[x - c] + 1);
    }
  }
  return best[amount] <= amount ? best[amount] : -1;
