import sys


def max_meetings(rows: list[list[int]]) -> int:
    # <solve> return -1
    count = free = 0  # free: 회의실이 비는 시각
    for start, end in sorted(rows, key=⟦lambda row: row[1]⟧):
        if ⟦start >= free⟧:
            count += 1
            free = ⟦end⟧
    return count
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
rows = [[int(next(data)) for _ in range(2)] for _ in range(n)]
print(max_meetings(rows))
