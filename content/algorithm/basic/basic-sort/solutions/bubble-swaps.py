import sys


def count_swaps(a: list[int]) -> int:
    # <solve> return -1
    swaps = 0
    for end in range(len(a) - 1, 0, -1):
        for i in range(⟦end⟧):
            if ⟦a[i] > a[i + 1]⟧:
                a[i], a[i + 1] = ⟦a[i + 1], a[i]⟧
                swaps += 1
    return swaps
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
a = [int(next(data)) for _ in range(n)]
print(count_swaps(a))
