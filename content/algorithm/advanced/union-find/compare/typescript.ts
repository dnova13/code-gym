function groupCount(n: number, pairs: number[][]): number {
  const parent = Array.from({ length: n }, (_, i) => i); // 처음에는 모두 자기가 대표
  function find(x: number): number { // 묶음의 대표
    while (parent[x] !== x) x = parent[x] = parent[parent[x]]; // 한 칸 건너뛰어 붙인다
    return x;
  }
  let groups = n;
  for (const [a, b] of pairs) {
    if (find(a) === find(b)) continue; // 이미 같은 묶음
    parent[find(a)] = find(b); // 대표끼리 잇는다
    groups--;
  }
  return groups;
}

console.log(groupCount(6, [[0, 1], [2, 3], [1, 3], [0, 2]]));
