import heapq


def distances(n: int, roads: list[list[int]]) -> list[int]:
    near = [[] for _ in range(n)]
    for a, b, cost in roads:
        near[a].append((b, cost))
    dist = [float("inf")] * n
    dist[0] = 0
    queue = [(0, 0)]  # (비용, 점). 튜플은 앞의 것부터 비교한다
    while queue:
        cost, at = heapq.heappop(queue)
        if cost > dist[at]:  # 낡은 것은 버린다
            continue
        for to, more in near[at]:
            if cost + more < dist[to]:
                dist[to] = cost + more
                heapq.heappush(queue, (dist[to], to))
    return dist


print(*distances(4, [[0, 1, 4], [0, 2, 1], [2, 1, 2], [1, 3, 5]]))
