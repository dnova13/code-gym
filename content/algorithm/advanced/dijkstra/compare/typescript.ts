function distances(n: number, roads: number[][]): number[] {
  const dist: number[] = Array(n).fill(Infinity);
  const left = new Set(dist.keys()); // 아직 확정하지 않은 점
  dist[0] = 0;
  while (left.size > 0) { // 힙이 없으므로 가장 가까운 것을 훑어 찾는다. 점이 적으면 이걸로 충분하다
    let at = -1;
    for (const i of left) if (at === -1 || dist[i] < dist[at]) at = i;
    left.delete(at);
    for (const [a, b, cost] of roads) {
      if (a === at) dist[b] = Math.min(dist[b], dist[at] + cost);
    }
  }
  return dist;
}

console.log(distances(4, [[0, 1, 4], [0, 2, 1], [2, 1, 2], [1, 3, 5]]).join(" "));
