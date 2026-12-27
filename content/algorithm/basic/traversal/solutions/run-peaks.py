import sys


def count_peaks(a: list[int]) -> int:
    # <solve> return -1
    return sum(⟦left < mid > right⟧ for left, mid, right in zip(a, ⟦a[1:]⟧, ⟦a[2:]⟧))  # 참은 1로 더해진다
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
a = [int(next(data)) for _ in range(n)]
print(count_peaks(a))
