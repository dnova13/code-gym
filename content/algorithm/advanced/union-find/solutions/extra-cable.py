import sys


def first_extra(n: int, cables: list[list[int]]) -> int:
    # <solve> return -1
    parent = list(range(n))

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = ⟦parent[parent[x]]⟧
            x = parent[x]
        return ⟦x⟧

    for i, (x, y) in enumerate(cables, ⟦1⟧):
        a, b = find(x), ⟦find(y)⟧
        if ⟦a == b⟧:  # 이미 이어져 있다
            return i
        ⟦parent[a] = b⟧
    return 0
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
m = int(next(data))
cables = [[int(next(data)) for _ in range(2)] for _ in range(m)]
print(first_extra(n, cables))
