import sys


def shortest_span(target: int, a: list[int]) -> int:
    # <solve> return -1
    l = total = 0
    best = len(a) + 1
    for r, x in enumerate(a):
        total += ⟦x⟧
        while ⟦total >= target⟧:
            best = min(best, ⟦r - l + 1⟧)
            total -= ⟦a[l]⟧
            l += 1
    return best if best <= len(a) else 0
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
target = int(next(data))
a = [int(next(data)) for _ in range(n)]
print(shortest_span(target, a))
