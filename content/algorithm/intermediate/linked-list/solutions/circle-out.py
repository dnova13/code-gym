import sys


def circle_out(n: int, k: int) -> list[int]:
    # <solve> return []
    next_of = [⟦(i + 1) % n⟧ for i in range(n)]  # 마지막은 처음으로 이어진다
    prev, order = n - 1, []
    for _ in range(n):
        for _ in range(k - 1):
            prev = ⟦next_of[prev]⟧
        gone = next_of[prev]
        next_of[prev] = ⟦next_of[gone]⟧  # 건너뛰게 이으면 빠진다
        order.append(gone + 1)
    return order
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
k = int(next(data))
print(*circle_out(n, k))
