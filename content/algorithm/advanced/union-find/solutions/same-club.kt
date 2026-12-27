import java.util.StringTokenizer

fun sameClub(n: Int, events: Array<IntArray>): List<Int> {
    // <solve> return emptyList()
    val parent = IntArray(n) { ⟦it⟧ }
    fun find(start: Int): Int { // 모임의 대표
        var x = start
        while (⟦parent[x] != x⟧) {
            parent[x] = ⟦parent[parent[x]]⟧
            x = parent[x]
        }
        return x
    }
    val out = mutableListOf<Int>()
    for ((kind, a, b) in events) {
        if (kind == 0) parent[⟦find(a)⟧] = ⟦find(b)⟧
        else out += if (⟦find(a) == find(b)⟧) 1 else 0
    }
    return out
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val q = input.nextToken().toInt()
    val events = Array(q) { IntArray(3) { input.nextToken().toInt() } }
    println(sameClub(n, events).joinToString("\n"))
}
