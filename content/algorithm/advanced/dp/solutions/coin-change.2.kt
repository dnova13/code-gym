    // 동전을 하나씩 더 쓸 수 있게 하며 표를 고친다
    val best = IntArray(amount + 1) { amount + 1 }
    best[0] = 0
    for (c in unit) {
        for (x in c..amount) {
            best[x] = minOf(best[x], best[x - c] + 1)
        }
    }
    return if (best[amount] <= amount) best[amount] else -1
