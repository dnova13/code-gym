import java.util.StringTokenizer

fun firstExtra(n: Int, cables: Array<IntArray>): Int {
    // <solve> return -1
    val parent = IntArray(n) { it }
    fun find(start: Int): Int {
        var x = start
        while (parent[x] != x) {
            parent[x] = ⟦parent[parent[x]]⟧
            x = parent[x]
        }
        return ⟦x⟧
    }
    for ((i, cable) in cables.withIndex()) {
        val a = find(cable[0])
        val b = ⟦find(cable[1])⟧
        if (⟦a == b⟧) return ⟦i + 1⟧ // 이미 이어져 있다
        ⟦parent[a] = b⟧
    }
    return 0
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val m = input.nextToken().toInt()
    val cables = Array(m) { IntArray(2) { input.nextToken().toInt() } }
    println(firstExtra(n, cables))
}
