    # 2차원 표: best[i][w]는 앞의 i개로 무게 w까지 담을 때의 가치
    n = len(items)
    best = [[0] * (limit + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        weight, value = items[i - 1]
        for w in range(limit + 1):
            best[i][w] = best[i - 1][w]
            if w >= weight:
                best[i][w] = max(best[i][w], best[i - 1][w - weight] + value)
    return best[n][limit]
