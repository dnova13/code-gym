function maxWindow(a: number[], k: number): number {
  let sum = a.slice(0, k).reduce((x, y) => x + y, 0);
  let best = sum;
  for (let r = k; r < a.length; r++) {
    sum += a[r] - a[r - k]; // 새 값을 넣고 맨 왼쪽을 뺀다
    best = Math.max(best, sum);
  }
  return best;
}

console.log(maxWindow([1, 5, 2, 7, 3], 2));
