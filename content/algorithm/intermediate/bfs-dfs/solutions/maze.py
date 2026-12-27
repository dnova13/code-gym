import sys
from collections import deque


def escape(h: int, w: int, g: list[list[int]]) -> int:
    # <solve> return -1
    dist = [[⟦-1⟧] * w for _ in range(h)]
    dist[0][0] = 0
    queue = deque([(0, 0)])
    while queue:
        y, x = queue.⟦popleft()⟧
        for ny, nx in ((y, x + 1), (y + 1, x), (y, x - 1), (y - 1, x)):
            if 0 <= ny < h and 0 <= nx < w and ⟦g[ny][nx] == 0⟧ and dist[ny][nx] == -1:
                dist[ny][nx] = ⟦dist[y][x] + 1⟧
                queue.⟦append((ny, nx))⟧
    return dist[-1][-1]
    # <end>


data = iter(sys.stdin.read().split())
h = int(next(data))
w = int(next(data))
g = [[int(next(data)) for _ in range(w)] for _ in range(h)]
print(escape(h, w, g))
