function cheapest(n: number, edges: number[][]): number {
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x: number): number => (parent[x] === x ? x : (parent[x] = find(parent[x])));
  let total = 0;
  for (const [a, b, cost] of [...edges].sort((x, y) => x[2] - y[2])) { // 싼 선부터
    if (find(a) === find(b)) continue; // 고리가 생긴다
    parent[find(a)] = find(b);
    total += cost;
  }
  return total;
}

console.log(cheapest(4, [[0, 1, 3], [0, 2, 2], [1, 2, 1], [2, 3, 4]]));
