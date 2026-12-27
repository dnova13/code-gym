function stairs(n: number): number {
  const ways = [1]; // ways[i]: i칸을 오르는 방법의 수
  for (let i = 1; i <= n; i++) {
    ways[i] = ways[i - 1] + (ways[i - 2] ?? 0); // 마지막에 한 칸 또는 두 칸
  }
  return ways[n];
}

console.log(stairs(10));
