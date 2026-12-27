import heapq
import sys


def merge_cost(sizes):
    # <solve> return -1
    heapq.heapify(sizes)
    cost = 0
    while len(sizes) > ⟦1⟧:
        total = heapq.heappop(sizes) + heapq.heappop(sizes)
        cost += total
        ⟦heapq.heappush(sizes, total)⟧
    return cost
    # <end>


_, *sizes = map(int, sys.stdin.read().split())
print(merge_cost(sizes))
