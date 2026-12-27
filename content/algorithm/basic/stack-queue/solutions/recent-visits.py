import sys
from collections import deque


def recent_visits(span: int, times: list[int]) -> list[int]:
    # <solve> return []
    counts = []
    recent = ⟦deque⟧()
    for t in times:
        recent.append(t)
        while recent[0] < ⟦t - span⟧:
            recent.⟦popleft()⟧
        counts.append(⟦len(recent)⟧)
    return counts
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
span = int(next(data))
times = [int(next(data)) for _ in range(n)]
print(*recent_visits(span, times))
