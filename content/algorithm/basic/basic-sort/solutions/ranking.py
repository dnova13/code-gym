import sys


def ranking(rows: list[list[int]]) -> list[int]:
    # <solve> return []
    ids = range(1, len(rows) + 1)
    return sorted(ids, ⟦key⟧=lambda i: (⟦-rows[i - 1][0]⟧, ⟦rows[i - 1][1]⟧, i))
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
rows = [[int(next(data)) for _ in range(2)] for _ in range(n)]
print(*ranking(rows))
