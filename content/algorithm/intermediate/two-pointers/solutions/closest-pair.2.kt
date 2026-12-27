    // 0에서 가까운 순서로 늘어놓으면 답은 이웃한 두 수다
    val sorted = a.sortedBy { kotlin.math.abs(it) }
    var best = Int.MAX_VALUE
    for (i in 1 until sorted.size) {
        best = minOf(best, kotlin.math.abs(sorted[i - 1] + sorted[i]))
    }
    return best
