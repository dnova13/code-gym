function distances(n: number, roads: number[][]): number[] {
  const dist: number[] = Array(n).fill(Infinity); // Infinity에는 무엇을 더해도 Infinity
  dist[0] = 0;
  for (let round = 1; round < n; round++) { // 모든 길을 n-1번 되풀이해 본다
    for (const [from, to, cost] of roads) dist[to] = Math.min(dist[to], dist[from] + cost);
  }
  return dist;
}

console.log(distances(4, [[2, 3, 1], [1, 2, -2], [0, 1, 4], [0, 2, 3]]).join(" "));
