  // 유니온 파인드: i + n은 "i의 반대 팀"이다
  const parent = Array.from({ length: 2 * n }, (_, i) => i);
  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  for (const [a, b] of edges) {
    if (find(a) === find(b)) return false;
    parent[find(a)] = find(b + n);
    parent[find(b)] = find(a + n);
  }
  return true;
