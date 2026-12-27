import sys


def shortest_tour(n: int, dist: list[list[int]]) -> int:
    # <solve> return -1
    full, far = 1 << n, float("inf")
    dp = [[far] * n for _ in range(full)]  # dp[들른 곳들][지금 있는 곳]: 가장 짧은 거리
    dp[⟦1⟧][0] = 0  # 0번 집에만 들렀다
    for seen in range(1, full):
        for now, d in enumerate(dp[seen]):
            if d == far:
                continue
            for to in range(n):
                if ⟦seen >> to & 1⟧:
                    continue  # 이미 들렀다
                nxt = dp[⟦seen | 1 << to⟧]
                nxt[to] = min(nxt[to], d + ⟦dist[now][to]⟧)
    return min(dp[⟦full - 1⟧])
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
dist = [[int(next(data)) for _ in range(n)] for _ in range(n)]
print(shortest_tour(n, dist))
