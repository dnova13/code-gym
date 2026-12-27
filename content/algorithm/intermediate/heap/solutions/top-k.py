import heapq
import sys


def top_k(nums, k):
    # <solve> return []
    heap = []
    for n in nums:
        heapq.⟦heappush⟧(heap, n)
        if len(heap) > ⟦k⟧:
            heapq.⟦heappop⟧(heap)
    return sorted(heap, reverse=True)
    # <end>


n, k, *nums = map(int, sys.stdin.read().split())
print(*top_k(nums, k))
