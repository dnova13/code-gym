import sys


def missing_number(a: list[int]) -> int:
    # <solve> return -1
    last = len(a) + 1
    return ⟦last * (last + 1) // 2⟧ - ⟦sum(a)⟧
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
a = [int(next(data)) for _ in range(n)]
print(missing_number(a))
