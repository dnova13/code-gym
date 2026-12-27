import sys
from itertools import accumulate


def add_ranges(n: int, gifts: list[list[int]]) -> list[int]:
    # <solve> _ = accumulate
    # <solve> return []
    diff = [0] * (n + 1)  # diff[i]: 바로 앞 칸보다 얼마나 늘었나
    for left, right, value in gifts:
        diff[left - 1] ⟦+=⟧ value
        diff[⟦right⟧] ⟦-=⟧ value  # 구간이 끝난 다음 칸에서 되돌린다
    return list(⟦accumulate⟧(diff))[:n]
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
q = int(next(data))
gifts = [[int(next(data)) for _ in range(3)] for _ in range(q)]
print(*add_ranges(n, gifts))
