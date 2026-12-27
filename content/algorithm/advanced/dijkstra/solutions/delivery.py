import heapq
import sys


def delivery_times(n: int, roads: list[list[int]]) -> list[int]:
    # <solve> return []
    near = [[] for _ in range(n)]
    for a, b, time in roads:
        near[a].append((b, time))
        near[b].append(⟦(a, time)⟧)
    dist = [float("inf")] * n
    dist[0] = 0
    queue = [(0, 0)]  # (시간, 마을)
    while queue:
        time, at = heapq.⟦heappop⟧(queue)
        if ⟦time > dist[at]⟧:  # 낡은 것은 버린다
            continue
        for to, more in near[at]:
            if ⟦time + more < dist[to]⟧:
                dist[to] = time + more
                heapq.⟦heappush⟧(queue, (dist[to], to))
    return [-1 if d == float("inf") else d for d in dist]
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
m = int(next(data))
roads = [[int(next(data)) for _ in range(3)] for _ in range(m)]
print(*delivery_times(n, roads))
