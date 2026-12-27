import java.util.PriorityQueue
import java.util.StringTokenizer

fun cheapestTrip(n: Int, roads: Array<IntArray>): Int {
    // <solve> return -1
    // 자리 번호 = 도시 * 2 + 할인권을 썼나(0, 1)
    val graph = List(n) { mutableListOf<Pair<Int, Int>>() }
    for ((a, b, cost) in roads) {
        graph[a - 1] += (b - 1) to cost
        graph[b - 1] += (a - 1) to cost
    }
    val dist = IntArray(2 * n) { Int.MAX_VALUE }
    val heap = PriorityQueue<Pair<Int, Int>>(⟦compareBy⟧ { it.first }) // 거리, 자리
    fun reach(spot: Int, d: Int) {
        if (d >= dist[spot]) return
        dist[spot] = d
        heap += d to spot
    }
    reach(0, 0)
    while (heap.isNotEmpty()) {
        val (d, now) = heap.poll()
        if (d > dist[now]) continue // 더 짧은 길로 이미 다녀갔다
        val used = now % 2
        for ((to, cost) in graph[now / 2]) {
            reach(⟦to * 2 + used⟧, d + cost) // 할인권을 쓰지 않고 간다
            if (⟦used == 0⟧) reach(⟦to * 2 + 1⟧, d + ⟦cost / 2⟧) // 여기서 쓴다
        }
    }
    val best = minOf(dist[2 * n - 2], dist[2 * n - 1])
    return if (best == Int.MAX_VALUE) -1 else best
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val m = input.nextToken().toInt()
    val roads = Array(m) { IntArray(3) { input.nextToken().toInt() } }
    println(cheapestTrip(n, roads))
}
