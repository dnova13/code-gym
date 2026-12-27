import sys


def spiral(h: int, w: int, g: list[list[int]]) -> list[int]:
    # <solve> return []
    out = []
    top, bottom, left, right = 0, h - 1, 0, w - 1
    while ⟦top <= bottom and left <= right⟧:
        out += [g[top][x] for x in range(left, right + 1)]
        ⟦top += 1⟧
        out += [g[y][⟦right⟧] for y in range(top, bottom + 1)]
        right -= 1
        if ⟦top <= bottom⟧:
            out += [g[bottom][x] for x in range(right, left - 1, -1)]
        bottom -= 1
        if left <= right:
            out += [g[y][left] for y in range(⟦bottom, top - 1, -1⟧)]
        left += 1
    return out
    # <end>


data = iter(sys.stdin.read().split())
h = int(next(data))
w = int(next(data))
g = [[int(next(data)) for _ in range(w)] for _ in range(h)]
print(*spiral(h, w, g))
