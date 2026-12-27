    // 유니온 파인드: i + n은 "i의 반대 팀"이다
    val parent = IntArray(2 * n) { it }
    fun find(start: Int): Int {
        var x = start
        while (parent[x] != x) {
            parent[x] = parent[parent[x]]
            x = parent[x]
        }
        return x
    }
    for ((a, b) in edges) {
        if (find(a) == find(b)) return false
        parent[find(a)] = find(b + n)
        parent[find(b)] = find(a + n)
    }
    return true
