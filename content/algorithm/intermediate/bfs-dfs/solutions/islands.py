import sys


def count_islands(h: int, w: int, g: list[list[int]]) -> int:
    # <solve> return -1
    count = 0
    for sy in range(h):
        for sx in range(w):
            if g[sy][sx] == 0:
                continue
            ⟦count += 1⟧
            g[sy][sx] = 0  # 들른 땅은 바다로 바꾼다
            stack = [(sy, sx)]
            while ⟦stack⟧:
                y, x = stack.⟦pop()⟧
                for ny, nx in ((y, x + 1), (y + 1, x), (y, x - 1), (y - 1, x)):
                    if 0 <= ny < h and 0 <= nx < w and g[ny][nx] == 1:
                        g[ny][nx] = ⟦0⟧
                        stack.append((ny, nx))
    return count
    # <end>


data = iter(sys.stdin.read().split())
h = int(next(data))
w = int(next(data))
g = [[int(next(data)) for _ in range(w)] for _ in range(h)]
print(count_islands(h, w, g))
