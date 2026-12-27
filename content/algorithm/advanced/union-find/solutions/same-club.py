import sys


def same_club(n: int, events: list[list[int]]) -> list[int]:
    # <solve> return []
    parent = ⟦list(range(n))⟧

    def find(x: int) -> int:  # 모임의 대표
        while ⟦parent[x] != x⟧:
            parent[x] = ⟦parent[parent[x]]⟧
            x = parent[x]
        return x

    out = []
    for kind, a, b in events:
        if kind == 0:
            parent[⟦find(a)⟧] = ⟦find(b)⟧
        else:
            out.append(int(⟦find(a) == find(b)⟧))
    return out
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
q = int(next(data))
events = [[int(next(data)) for _ in range(3)] for _ in range(q)]
print(*same_club(n, events), sep="\n")
