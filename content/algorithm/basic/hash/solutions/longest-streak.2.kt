    // 정렬해서 앞의 날과 이어지는지 본다
    days.sort()
    var best = 1
    var length = 1
    for (i in 1 until days.size) {
        if (days[i] == days[i - 1]) continue
        length = if (days[i] == days[i - 1] + 1) length + 1 else 1
        best = maxOf(best, length)
    }
    return best
