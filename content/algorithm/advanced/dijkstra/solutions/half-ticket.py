import heapq
import sys


def cheapest_trip(n: int, roads: list[list[int]]) -> int:
    # <solve> return -1
    graph = [[] for _ in range(n + 1)]
    for a, b, cost in roads:
        graph[a].append((b, cost))
        graph[b].append((a, cost))
    dist = {(1, 0): 0}  # (도시, 할인권을 썼나): 거리
    heap = [(0, 1, 0)]
    while heap:
        d, city, used = heapq.⟦heappop⟧(heap)
        if d > dist[city, used]:
            continue  # 더 짧은 길로 이미 다녀갔다
        if city == n:
            return d  # 가까운 것부터 꺼내므로 처음 닿은 때가 답이다
        for to, cost in graph[city]:
            ways = [(d + cost, to, ⟦used⟧)]  # 할인권을 쓰지 않고 간다
            if ⟦used == 0⟧:
                ways.append((d + ⟦cost // 2⟧, to, ⟦1⟧))  # 여기서 쓴다
            for way in ways:
                if way[0] < dist.get(way[1:], float("inf")):
                    dist[way[1:]] = way[0]
                    heapq.heappush(heap, way)
    return -1
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
m = int(next(data))
roads = [[int(next(data)) for _ in range(3)] for _ in range(m)]
print(cheapest_trip(n, roads))
