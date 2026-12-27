fun groupCount(n: Int, pairs: Array<IntArray>): Int {
    val parent = IntArray(n) { it } // 처음에는 모두 자기가 대표
    tailrec fun find(x: Int): Int { // 묶음의 대표
        if (parent[x] == x) return x
        parent[x] = parent[parent[x]] // 한 칸 건너뛰어 붙인다
        return find(parent[x])
    }
    var groups = n
    for ((a, b) in pairs) {
        if (find(a) == find(b)) continue // 이미 같은 묶음
        parent[find(a)] = find(b) // 대표끼리 잇는다
        groups--
    }
    return groups
}

fun main() {
    println(groupCount(6, arrayOf(intArrayOf(0, 1), intArrayOf(2, 3), intArrayOf(1, 3), intArrayOf(0, 2))))
}
