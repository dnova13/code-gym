import sys
from collections import defaultdict


def count_pairs(target: int, a: list[int]) -> int:
    # <solve> return -1
    seen = ⟦defaultdict⟧(int)
    count = 0
    for x in a:
        count += seen.get(⟦target - x⟧, 0)
        seen[x] ⟦+= 1⟧
    return count
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
target = int(next(data))
a = [int(next(data)) for _ in range(n)]
print(count_pairs(target, a))
