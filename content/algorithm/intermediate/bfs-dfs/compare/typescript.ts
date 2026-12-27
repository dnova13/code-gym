function visitOrder(n: number, edges: number[][]): number[] {
  const near: number[][] = Array.from({ length: n }, () => []); // 점마다 이웃 목록
  for (const [a, b] of edges) {
    near[a].push(b);
    near[b].push(a);
  }
  const seen = new Set([0]);
  const queue = [0];
  for (const at of queue) { // 도는 동안 뒤에 붙은 것도 이어서 돈다
    for (const to of near[at]) {
      if (seen.has(to)) continue;
      seen.add(to); // 넣을 때 표시한다
      queue.push(to);
    }
  }
  return queue;
}

console.log(visitOrder(5, [[0, 1], [0, 2], [1, 3], [2, 4]]).join(" "));
