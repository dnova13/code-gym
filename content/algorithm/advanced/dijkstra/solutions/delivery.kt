import java.util.PriorityQueue
import java.util.StringTokenizer

fun deliveryTimes(n: Int, roads: Array<IntArray>): IntArray {
    // <solve> return intArrayOf()
    val near = List(n) { mutableListOf<Pair<Int, Int>>() }
    for ((a, b, time) in roads) {
        near[a] += b to time
        near[b] += ⟦a to time⟧
    }
    val dist = IntArray(n) { Int.MAX_VALUE }
    val queue = PriorityQueue<Pair<Int, Int>>(compareBy { ⟦it.first⟧ }) // (시간, 마을)
    dist[0] = 0
    queue.add(0 to 0)
    while (queue.isNotEmpty()) {
        val (time, at) = queue.⟦poll()⟧
        if (⟦time > dist[at]⟧) continue // 낡은 것은 버린다
        for ((to, more) in near[at]) {
            if (⟦time + more < dist[to]⟧) {
                dist[to] = time + more
                queue.add(⟦dist[to] to to⟧)
            }
        }
    }
    return IntArray(n) { if (dist[it] == Int.MAX_VALUE) -1 else dist[it] }
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val m = input.nextToken().toInt()
    val roads = Array(m) { IntArray(3) { input.nextToken().toInt() } }
    println(deliveryTimes(n, roads).joinToString(" "))
}
