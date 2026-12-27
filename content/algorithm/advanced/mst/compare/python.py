def cheapest(n: int, edges: list[list[int]]) -> int:
    parent = list(range(n))

    def find(x: int) -> int:
        if parent[x] != x:
            parent[x] = find(parent[x])
        return parent[x]

    total = 0
    for a, b, cost in sorted(edges, key=lambda e: e[2]):  # 싼 선부터
        if find(a) != find(b):  # 같으면 고리가 생긴다
            parent[find(a)] = find(b)
            total += cost
    return total


print(cheapest(4, [[0, 1, 3], [0, 2, 2], [1, 2, 1], [2, 3, 4]]))
