def distances(n: int, roads: list[list[int]]) -> list[int]:
    dist = [0] + [float("inf")] * (n - 1)  # inf에는 무엇을 더해도 inf
    for _ in range(n - 1):  # 모든 길을 n-1번 되풀이해 본다
        for start, to, cost in roads:
            dist[to] = min(dist[to], dist[start] + cost)
    return dist


print(*distances(4, [[2, 3, 1], [1, 2, -2], [0, 1, 4], [0, 2, 3]]))
