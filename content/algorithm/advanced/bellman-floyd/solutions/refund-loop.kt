import java.util.StringTokenizer

fun hasRefundLoop(n: Int, roads: Array<IntArray>): Boolean {
    // <solve> return false
    val far = Int.MAX_VALUE
    val dist = IntArray(n) { far }
    dist[0] = 0
    repeat(⟦n⟧) { // n-1번이면 정해져야 한다. 한 번 더 해 본다
        var changed = false
        for ((from, to, cost) in roads) {
            if (⟦dist[from] != far⟧ && ⟦dist[from] + cost < dist[to]⟧) {
                dist[to] = dist[from] + cost
                changed = ⟦true⟧
            }
        }
        if (!changed) return ⟦false⟧
    }
    return true
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val m = input.nextToken().toInt()
    val roads = Array(m) { IntArray(3) { input.nextToken().toInt() } }
    println(if (hasRefundLoop(n, roads)) "yes" else "no")
}
