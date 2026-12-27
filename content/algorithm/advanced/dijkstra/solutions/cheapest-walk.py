import heapq
import sys


def cheapest_walk(h: int, w: int, g: list[list[int]]) -> int:
    # <solve> return -1
    dist = [[float("inf")] * w for _ in range(h)]
    dist[0][0] = ⟦g[0][0]⟧
    queue = [(g[0][0], 0, 0)]  # (비용, 줄, 칸)
    while queue:
        cost, y, x = heapq.heappop(queue)
        if ⟦cost > dist[y][x]⟧:
            continue
        for ny, nx in ((y, x + 1), (y + 1, x), (y, x - 1), (y - 1, x)):
            if 0 <= ny < h and 0 <= nx < w and ⟦cost + g[ny][nx]⟧ < dist[ny][nx]:
                dist[ny][nx] = cost + g[ny][nx]
                heapq.heappush(queue, (⟦dist[ny][nx]⟧, ny, nx))
    return dist[-1][-1]
    # <end>


data = iter(sys.stdin.read().split())
h = int(next(data))
w = int(next(data))
g = [[int(next(data)) for _ in range(w)] for _ in range(h)]
print(cheapest_walk(h, w, g))
