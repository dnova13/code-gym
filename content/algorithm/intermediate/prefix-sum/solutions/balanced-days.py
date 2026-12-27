import sys


def longest_balanced(days: list[int]) -> int:
    # <solve> return -1
    first = {⟦0: 0⟧}  # 합이 처음 나온 자리
    total = best = 0
    for i, day in enumerate(days, 1):
        total += 1 if day == 1 else ⟦-1⟧
        start = first.⟦setdefault⟧(total, i)
        best = max(best, ⟦i - start⟧)
    return best
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
days = [int(next(data)) for _ in range(n)]
print(longest_balanced(days))
