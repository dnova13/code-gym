import java.util.StringTokenizer

fun canSplit(n: Int, edges: Array<IntArray>): Boolean {
    // <solve> return false
    val near = List(n) { mutableListOf<Int>() }
    for ((a, b) in edges) {
        near[a] += b
        near[b] += a
    }
    val team = IntArray(n) // 0: 아직, 1과 -1: 두 팀
    for (start in 0 until n) {
        if (team[start] != 0) continue
        team[start] = 1
        val queue = ArrayDeque(listOf(start))
        while (queue.isNotEmpty()) {
            val at = queue.removeFirst()
            for (to in near[at]) {
                if (⟦team[to] == team[at]⟧) return false
                if (team[to] == ⟦0⟧) {
                    team[to] = ⟦-team[at]⟧
                    queue.addLast(to)
                }
            }
        }
    }
    return ⟦true⟧
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val m = input.nextToken().toInt()
    val edges = Array(m) { IntArray(2) { input.nextToken().toInt() } }
    println(if (canSplit(n, edges)) "yes" else "no")
}
