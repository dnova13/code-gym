import java.util.StringTokenizer

fun joinCost(n: Int, k: Int, cables: Array<IntArray>): Int {
    // <solve> return -1
    val parent = IntArray(n + 1) { it }
    fun find(start: Int): Int { // 무리의 대표
        var x = start
        while (parent[x] != x) {
            parent[x] = parent[parent[x]]
            x = parent[x]
        }
        return x
    }
    var groups = n
    var total = 0
    for ((from, to, cost) in cables.⟦sortedBy⟧ { it[2] }) { // 싼 줄부터
        if (⟦groups == k⟧) break // 무리가 k개가 되면 멈춘다
        val a = find(from)
        val b = find(to)
        if (⟦a == b⟧) continue // 이미 이어졌다
        parent[a] = b
        total += ⟦cost⟧
        ⟦groups--⟧
    }
    return total
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val m = input.nextToken().toInt()
    val k = input.nextToken().toInt()
    val cables = Array(m) { IntArray(3) { input.nextToken().toInt() } }
    println(joinCost(n, k, cables))
}
