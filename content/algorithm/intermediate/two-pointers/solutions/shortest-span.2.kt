    // 왼쪽을 하나씩 옮기며, 모자라면 오른쪽을 늘린다
    val n = a.size
    var r = 0
    var total = 0
    var best = n + 1
    for (l in 0 until n) {
        while (r < n && total < target) total += a[r++]
        if (total < target) break
        best = minOf(best, r - l)
        total -= a[l]
    }
    return if (best <= n) best else 0
