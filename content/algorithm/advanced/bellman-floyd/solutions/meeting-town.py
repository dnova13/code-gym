import sys


def meeting_town(n: int, roads: list[list[int]]) -> list[int]:
    # <solve> return []
    d = [[0 if i == j else ⟦float("inf")⟧ for j in range(n)] for i in range(n)]
    for a, b, time in roads:
        d[a][b] = d[b][a] = ⟦min(d[a][b], time)⟧
    for ⟦k⟧ in range(n):  # 거쳐 가는 마을이 맨 바깥
        for i in range(n):
            for j in range(n):
                if ⟦d[i][k] + d[k][j]⟧ < d[i][j]:
                    d[i][j] = d[i][k] + d[k][j]
    worst = [⟦max(row)⟧ for row in d]
    return [worst.index(min(worst)), ⟦min(worst)⟧]
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
m = int(next(data))
roads = [[int(next(data)) for _ in range(3)] for _ in range(m)]
print(*meeting_town(n, roads))
