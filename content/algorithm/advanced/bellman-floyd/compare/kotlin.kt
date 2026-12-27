fun distances(n: Int, roads: Array<IntArray>): List<Int> {
    val far = Int.MAX_VALUE
    val dist = MutableList(n) { if (it == 0) 0 else far }
    repeat(n - 1) { // 모든 길을 n-1번 되풀이해 본다
        for ((from, to, cost) in roads) {
            if (dist[from] != far) dist[to] = minOf(dist[to], dist[from] + cost)
        }
    }
    return dist
}

fun main() {
    println(distances(4, arrayOf(intArrayOf(2, 3, 1), intArrayOf(1, 2, -2), intArrayOf(0, 1, 4), intArrayOf(0, 2, 3))).joinToString(" "))
}
