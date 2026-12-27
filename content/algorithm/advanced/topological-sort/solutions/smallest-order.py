import heapq
import sys


def smallest_order(n: int, rules: list[list[int]]) -> list[int]:
    # <solve> return []
    waiting = [[] for _ in range(n)]
    left = [0] * n
    for a, b in rules:
        waiting[a].append(b)
        ⟦left[b] += 1⟧
    ready = [i for i in range(n) if left[i] == 0]  # 작은 것부터라서 이미 힙이다
    order = []
    while ready:
        at = heapq.⟦heappop⟧(ready)  # 항상 가장 작은 번호가 나온다
        order.append(at)
        for b in waiting[at]:
            left[b] -= 1
            if ⟦left[b] == 0⟧:
                heapq.⟦heappush⟧(ready, b)
    return order if ⟦len(order) == n⟧ else [-1]
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
m = int(next(data))
rules = [[int(next(data)) for _ in range(2)] for _ in range(m)]
print(*smallest_order(n, rules))
