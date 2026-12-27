import java.util.PriorityQueue

fun distances(n: Int, roads: Array<IntArray>): List<Int> {
    val near = List(n) { mutableListOf<Pair<Int, Int>>() }
    for ((a, b, cost) in roads) near[a] += b to cost
    val dist = MutableList(n) { Int.MAX_VALUE }
    val queue = PriorityQueue<Pair<Int, Int>>(compareBy { it.first }) // 비용이 작은 것부터
    dist[0] = 0
    queue += 0 to 0
    while (queue.isNotEmpty()) {
        val (cost, at) = queue.poll()
        if (cost > dist[at]) continue // 낡은 것은 버린다
        for ((to, more) in near[at]) {
            if (cost + more >= dist[to]) continue
            dist[to] = cost + more
            queue += dist[to] to to
        }
    }
    return dist
}

fun main() {
    println(distances(4, arrayOf(intArrayOf(0, 1, 4), intArrayOf(0, 2, 1), intArrayOf(2, 1, 2), intArrayOf(1, 3, 5))).joinToString(" "))
}
