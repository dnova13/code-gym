import sys


def closest_pair(a: list[int]) -> int:
    # <solve> return -1
    a.⟦sort()⟧
    l, r = 0, ⟦len(a) - 1⟧
    best = float("inf")
    while l < r:
        total = a[l] + a[r]
        best = min(best, abs(total))
        if ⟦total > 0⟧:
            r -= 1
        else:
            l += 1
    return best
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
a = [int(next(data)) for _ in range(n)]
print(closest_pair(a))
