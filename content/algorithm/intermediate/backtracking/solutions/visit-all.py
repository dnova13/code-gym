import sys


def count_walks(grid: list[str]) -> int:
    # <solve> return -1
    free = {(y, x) for y, row in enumerate(grid) for x, c in enumerate(row) if c == "."}

    def walk(y: int, x: int) -> int:
        if (y, x) not in free:
            return 0  # 밖이거나 막힌 칸, 이미 밟은 칸
        if ⟦len(free) == 1⟧:
            return 1  # 마지막 칸에 섰다
        free.⟦remove⟧((y, x))  # 밟은 칸을 막고
        ways = walk(y + 1, x) + walk(y - 1, x) + walk(y, x + 1) + walk(y, x - 1)
        free.⟦add⟧((y, x))  # 돌아가기 전에 되돌린다
        return ways

    return walk(0, 0)
    # <end>


data = iter(sys.stdin.read().split())
h = int(next(data))
w = int(next(data))
grid = [next(data) for _ in range(h)]
print(count_walks(grid))
