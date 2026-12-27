import sys


def has_refund_loop(n: int, roads: list[list[int]]) -> bool:
    # <solve> return False
    dist = [⟦float("inf")⟧] * n  # inf에는 무엇을 더해도 inf라서 따로 확인하지 않아도 된다
    dist[0] = 0
    for _ in range(⟦n⟧):  # n-1번이면 정해져야 한다. 한 번 더 해 본다
        changed = False
        for start, to, cost in roads:
            if ⟦dist[start] + cost < dist[to]⟧:
                dist[to] = dist[start] + cost
                changed = ⟦True⟧
        if not changed:
            return ⟦False⟧
    return True
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
m = int(next(data))
roads = [[int(next(data)) for _ in range(3)] for _ in range(m)]
print("yes" if has_refund_loop(n, roads) else "no")
