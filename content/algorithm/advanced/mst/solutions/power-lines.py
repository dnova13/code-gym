import sys


def power_lines(n: int, lines: list[list[int]]) -> int:
    # <solve> return -1
    parent = list(range(n))

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    total = picked = 0
    for x, y, cost in sorted(lines, key=⟦lambda line: line[2]⟧):  # 싼 것부터
        a, b = find(x), find(y)
        if ⟦a == b⟧:  # 이미 이어져 있다
            continue
        ⟦parent[a] = b⟧
        total += cost
        picked += 1
    return total if picked == ⟦n - 1⟧ else -1
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
m = int(next(data))
lines = [[int(next(data)) for _ in range(3)] for _ in range(m)]
print(power_lines(n, lines))
