import sys


def join_cost(n: int, k: int, cables: list[list[int]]) -> int:
    # <solve> return -1
    parent = list(range(n + 1))

    def find(x: int) -> int:  # 무리의 대표
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    groups, total = n, 0
    for a, b, cost in sorted(cables, key=⟦lambda c: c[2]⟧):  # 싼 줄부터
        if ⟦groups == k⟧:
            break  # 무리가 k개가 되면 멈춘다
        a, b = find(a), find(b)
        if ⟦a == b⟧:
            continue  # 이미 이어졌다
        parent[a] = b
        total += ⟦cost⟧
        ⟦groups -= 1⟧
    return total
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
m = int(next(data))
k = int(next(data))
cables = [[int(next(data)) for _ in range(3)] for _ in range(m)]
print(join_cost(n, k, cables))
