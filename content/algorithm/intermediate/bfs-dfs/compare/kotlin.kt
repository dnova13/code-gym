fun visitOrder(n: Int, edges: Array<IntArray>): List<Int> {
    val near = List(n) { mutableListOf<Int>() } // 점마다 이웃 목록
    for ((a, b) in edges) {
        near[a] += b
        near[b] += a
    }
    val seen = BooleanArray(n)
    val queue = ArrayDeque(listOf(0))
    val order = mutableListOf<Int>()
    seen[0] = true
    while (queue.isNotEmpty()) {
        val at = queue.removeFirst() // removeLast로 바꾸면 깊이 우선에 가까워진다
        order += at
        for (to in near[at]) {
            if (seen[to]) continue
            seen[to] = true // 넣을 때 표시한다
            queue.addLast(to)
        }
    }
    return order
}

fun main() {
    println(visitOrder(5, arrayOf(intArrayOf(0, 1), intArrayOf(0, 2), intArrayOf(1, 3), intArrayOf(2, 4))).joinToString(" "))
}
