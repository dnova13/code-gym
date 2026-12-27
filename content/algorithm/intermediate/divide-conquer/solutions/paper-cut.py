import sys


def count_papers(n: int, g: list[list[int]]) -> list[int]:
    # <solve> return []
    count = [0, 0]

    def cut(y: int, x: int, size: int) -> None:
        color = g[y][x]
        if all(⟦g[r][c] == color⟧ for r in range(y, y + size) for c in range(x, x + size)):
            ⟦count[color] += 1⟧
            return
        half = ⟦size // 2⟧
        for ny in (y, ⟦y + half⟧):
            for nx in (x, x + half):
                cut(ny, nx, half)

    cut(0, 0, n)
    return count
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
g = [[int(next(data)) for _ in range(n)] for _ in range(n)]
print(*count_papers(n, g))
