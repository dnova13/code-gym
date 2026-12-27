import sys


def cheapest_flight(n: int, k: int, flights: list[list[int]]) -> int:
    # <solve> return -1
    dist = [float("inf")] * (n + 1)
    dist[1] = 0
    for _ in range(⟦k + 1⟧):  # 갈아타기 k번이면 비행기는 k+1번
        before = dist⟦[:]⟧  # 지난 바퀴의 값을 따로 둔다
        for start, to, cost in flights:
            if ⟦before[start] + cost⟧ < dist[to]:
                dist[to] = before[start] + cost
    return -1 if dist[n] == float("inf") else dist[n]
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
m = int(next(data))
k = int(next(data))
flights = [[int(next(data)) for _ in range(3)] for _ in range(m)]
print(cheapest_flight(n, k, flights))
