def group_count(n: int, pairs: list[list[int]]) -> int:
    parent = list(range(n))  # 처음에는 모두 자기가 대표

    def find(x: int) -> int:  # 묶음의 대표
        while parent[x] != x:
            parent[x] = x = parent[parent[x]]  # 한 칸 건너뛰어 붙인다
        return x

    groups = n
    for a, b in pairs:
        if find(a) != find(b):
            parent[find(a)] = find(b)  # 대표끼리 잇는다
            groups -= 1
    return groups


print(group_count(6, [[0, 1], [2, 3], [1, 3], [0, 2]]))
