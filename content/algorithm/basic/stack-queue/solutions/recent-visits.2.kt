    // times가 곧 큐이므로 시작 위치만 옮긴다
    val counts = IntArray(times.size)
    var start = 0
    for (i in times.indices) {
        while (times[start] < times[i] - span) start++
        counts[i] = i - start + 1
    }
    return counts
