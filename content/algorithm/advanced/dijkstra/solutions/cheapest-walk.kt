import java.util.PriorityQueue
import java.util.StringTokenizer

fun cheapestWalk(h: Int, w: Int, g: Array<IntArray>): Int {
    // <solve> return -1
    val dist = IntArray(h * w) { Int.MAX_VALUE }
    val queue = PriorityQueue<Pair<Int, Int>>(compareBy { it.first }) // (비용, 칸)
    dist[0] = ⟦g[0][0]⟧
    queue.add(dist[0] to 0)
    while (queue.isNotEmpty()) {
        val (cost, at) = queue.poll()
        if (⟦cost > dist[at]⟧) continue
        val (y, x) = at / w to at % w
        for ((ny, nx) in listOf(y to x + 1, y + 1 to x, y to x - 1, y - 1 to x)) {
            if (ny !in 0 until h || nx !in 0 until w) continue
            val to = ⟦ny * w + nx⟧
            val next = ⟦cost + g[ny][nx]⟧
            if (next < dist[to]) {
                dist[to] = next
                queue.add(⟦next to to⟧)
            }
        }
    }
    return dist.last()
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val h = input.nextToken().toInt()
    val w = input.nextToken().toInt()
    val g = Array(h) { IntArray(w) { input.nextToken().toInt() } }
    println(cheapestWalk(h, w, g))
}
