import sys


def count_queens(n: int) -> int:
    # <solve> return -1
    columns, sums, diffs = set(), set(), set()  # 쓰고 있는 칸과 두 방향 대각선

    def place(row: int) -> int:
        if row == n:
            return ⟦1⟧
        count = 0
        for x in range(n):
            if x in columns or ⟦row + x in sums⟧ or row - x in diffs:
                continue
            columns.add(x); sums.add(row + x); diffs.add(row - x)
            count += ⟦place(row + 1)⟧
            columns.⟦remove⟧(x); sums.remove(row + x); diffs.remove(row - x)
        return count

    return place(0)
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
print(count_queens(n))
