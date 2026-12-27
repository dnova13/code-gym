fun cheapest(n: Int, edges: Array<IntArray>): Int {
    val parent = IntArray(n) { it }
    fun find(x: Int): Int = if (parent[x] == x) x else find(parent[x]).also { parent[x] = it }
    var total = 0
    for ((a, b, cost) in edges.sortedBy { it[2] }) { // 싼 선부터
        if (find(a) == find(b)) continue // 고리가 생긴다
        parent[find(a)] = find(b)
        total += cost
    }
    return total
}

fun main() {
    println(cheapest(4, arrayOf(intArrayOf(0, 1, 3), intArrayOf(0, 2, 2), intArrayOf(1, 2, 1), intArrayOf(2, 3, 4))))
}
