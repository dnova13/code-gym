import sys


def unique_run(s: str) -> int:
    # <solve> return -1
    last = {}  # 글자가 마지막으로 나온 자리
    l = best = 0
    for r, c in enumerate(s):
        l = ⟦max⟧(l, last.get(c, -1) + 1)
        last[c] = ⟦r⟧
        best = max(best, ⟦r - l + 1⟧)
    return best
    # <end>


data = iter(sys.stdin.read().split())
s = next(data)
print(unique_run(s))
