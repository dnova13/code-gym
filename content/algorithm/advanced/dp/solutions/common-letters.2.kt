    // 바로 앞 줄만 있으면 된다
    var before = IntArray(b.length + 1)
    for (x in a) {
        val now = IntArray(b.length + 1)
        for (j in 1..b.length) {
            now[j] = if (x == b[j - 1]) before[j - 1] + 1 else maxOf(before[j], now[j - 1])
        }
        before = now
    }
    return before.last()
