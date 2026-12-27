import java.util.StringTokenizer

fun escape(h: Int, w: Int, g: Array<IntArray>): Int {
    // <solve> return -1
    val dist = IntArray(h * w) { ⟦-1⟧ }
    val queue = ArrayDeque(listOf(0))
    dist[0] = 0
    while (queue.isNotEmpty()) {
        val at = queue.⟦removeFirst()⟧
        val (y, x) = at / w to at % w
        for ((dy, dx) in listOf(0 to 1, 1 to 0, 0 to -1, -1 to 0)) {
            val (ny, nx) = y + dy to x + dx
            if (ny !in 0 until h || nx !in 0 until w || ⟦g[ny][nx] == 1⟧) continue
            val to = ny * w + nx
            if (dist[to] != -1) continue
            dist[to] = ⟦dist[at] + 1⟧
            queue.⟦addLast(to)⟧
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
    println(escape(h, w, g))
}
