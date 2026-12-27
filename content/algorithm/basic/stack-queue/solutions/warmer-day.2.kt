    // 뒤에서부터 채우면, 이미 구한 답만큼 건너뛸 수 있다
    val n = temps.size
    val wait = IntArray(n)
    for (i in n - 2 downTo 0) {
        var j = i + 1
        while (j < n && temps[j] <= temps[i]) j = if (wait[j] > 0) j + wait[j] else n
        if (j < n) wait[i] = j - i
    }
    return wait
