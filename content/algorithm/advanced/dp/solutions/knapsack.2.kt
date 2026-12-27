    // 2차원 표: best[i][w]는 앞의 i개로 무게 w까지 담을 때의 가치
    val n = items.size
    val best = Array(n + 1) { IntArray(limit + 1) }
    for (i in 1..n) {
        val (weight, value) = items[i - 1]
        for (w in 0..limit) {
            best[i][w] = best[i - 1][w]
            if (w >= weight) best[i][w] = maxOf(best[i][w], best[i - 1][w - weight] + value)
        }
    }
    return best[n][limit]
