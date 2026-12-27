    // 정렬하는 대신 글자마다 센 횟수를 키로 쓴다
    val keys = HashSet<List<Int>>()
    for (w in words) {
        val count = IntArray(26)
        for (c in w) count[c - 'a']++
        keys.add(count.toList())
    }
    return keys.size
