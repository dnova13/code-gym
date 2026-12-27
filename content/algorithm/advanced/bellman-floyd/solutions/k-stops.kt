import java.util.StringTokenizer

fun cheapestFlight(n: Int, k: Int, flights: Array<IntArray>): Int {
    // <solve> return -1
    val far = 1_000_000_000
    val dist = IntArray(n + 1) { far }
    dist[1] = 0
    repeat(⟦k + 1⟧) { // 갈아타기 k번이면 비행기는 k+1번
        val before = dist.⟦copyOf()⟧ // 지난 바퀴의 값을 따로 둔다
        for ((from, to, cost) in flights) dist[to] = minOf(dist[to], ⟦before[from] + cost⟧)
    }
    return if (dist[n] >= far) -1 else dist[n]
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val m = input.nextToken().toInt()
    val k = input.nextToken().toInt()
    val flights = Array(m) { IntArray(3) { input.nextToken().toInt() } }
    println(cheapestFlight(n, k, flights))
}
