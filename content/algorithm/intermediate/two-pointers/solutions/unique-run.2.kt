    // 구간에 든 글자를 집합에 담고, 겹치면 왼쪽부터 뺀다
    val seen = HashSet<Char>()
    var l = 0
    var best = 0
    for (r in s.indices) {
        while (s[r] in seen) seen.remove(s[l++])
        seen.add(s[r])
        best = maxOf(best, r - l + 1)
    }
    return best
