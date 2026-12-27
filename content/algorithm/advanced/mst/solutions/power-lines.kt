import java.util.StringTokenizer

fun powerLines(n: Int, lines: Array<IntArray>): Int {
    // <solve> return -1
    val parent = IntArray(n) { it }
    fun find(start: Int): Int {
        var x = start
        while (parent[x] != x) {
            parent[x] = parent[parent[x]]
            x = parent[x]
        }
        return x
    }
    lines.sortBy { ⟦it[2]⟧ } // 싼 것부터
    var total = 0
    var picked = 0
    for ((x, y, cost) in lines) {
        val a = find(x)
        val b = find(y)
        if (⟦a == b⟧) continue // 이미 이어져 있다
        ⟦parent[a] = b⟧
        total += cost
        picked++
    }
    return if (picked == ⟦n - 1⟧) total else -1
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val m = input.nextToken().toInt()
    val lines = Array(m) { IntArray(3) { input.nextToken().toInt() } }
    println(powerLines(n, lines))
}
