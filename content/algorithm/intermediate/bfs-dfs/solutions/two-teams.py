import sys
from collections import deque


def can_split(n: int, edges: list[list[int]]) -> bool:
    # <solve> return False
    near = [[] for _ in range(n)]
    for a, b in edges:
        near[a].append(b)
        near[b].append(a)
    team = [0] * n  # 0: 아직, 1과 -1: 두 팀
    for start in range(n):
        if team[start] != 0:
            continue
        team[start] = 1
        queue = deque([start])
        while queue:
            at = queue.popleft()
            for to in near[at]:
                if ⟦team[to] == team[at]⟧:
                    return False
                if team[to] == ⟦0⟧:
                    team[to] = ⟦-team[at]⟧
                    queue.append(to)
    return ⟦True⟧
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
m = int(next(data))
edges = [[int(next(data)) for _ in range(2)] for _ in range(m)]
print("yes" if can_split(n, edges) else "no")
