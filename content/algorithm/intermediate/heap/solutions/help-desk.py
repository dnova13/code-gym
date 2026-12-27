import heapq
import sys

lines = sys.stdin.read().splitlines()[1:]
# <solve>
waiting = []
last_id = 0
out = []
for line in lines:
    event = list(map(int, line.split()))
    if event[0] == 1:
        last_id += 1
        heapq.heappush(waiting, (⟦-event[1]⟧, ⟦last_id⟧))
    else:
        out.append(heapq.heappop(waiting)[1] if waiting else ⟦0⟧)
print("\n".join(map(str, out)))
# <end>
