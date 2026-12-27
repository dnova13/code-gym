import sys


def live_sales(a: list[int], events: list[list[int]]) -> list[int]:
    # <solve> return []
    size = 1
    while size < len(a):
        size *= 2
    tree = [0] * ⟦size⟧ + a + [0] * (size - len(a))
    for i in range(size - 1, 0, -1):
        tree[i] = ⟦tree[2 * i] + tree[2 * i + 1]⟧
    out = []
    for kind, x, y in events:
        if kind == 1:
            i = size + x
            tree[i] = y
            while i > 1:  # 위로 올라가며 고친다
                i = ⟦i // 2⟧
                tree[i] = tree[2 * i] + tree[2 * i + 1]
        else:
            l, r = size + x, ⟦size + y + 1⟧
            total = 0
            while l < r:
                if ⟦l % 2 == 1⟧:
                    total += tree[l]
                    l += 1
                if r % 2 == 1:
                    ⟦r -= 1⟧
                    total += tree[r]
                l //= 2
                r //= 2
            out.append(total)
    return out
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
q = int(next(data))
a = [int(next(data)) for _ in range(n)]
events = [[int(next(data)) for _ in range(3)] for _ in range(q)]
print(*live_sales(a, events), sep="\n")
