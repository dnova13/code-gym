import sys


def take_seats(n: int, ks: list[int]) -> list[int]:
    # <solve> return []
    size = 1
    while size < n:
        size *= 2
    empty = [0] * size + [1] * n + [0] * (size - n)  # 칸마다 그 아래의 빈자리 수
    for i in range(size - 1, 0, -1):
        empty[i] = ⟦empty[2 * i] + empty[2 * i + 1]⟧
    seats = []
    for k in ks:
        at = 1
        ⟦empty[at] -= 1⟧
        while ⟦at < size⟧:
            at *= 2  # 왼쪽 아래로
            if ⟦empty[at] < k⟧:
                k -= ⟦empty[at]⟧
                at += 1  # 오른쪽으로
            empty[at] -= 1
        seats.append(⟦at - size + 1⟧)
    return seats
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
q = int(next(data))
ks = [int(next(data)) for _ in range(q)]
print(*take_seats(n, ks), sep="\n")
