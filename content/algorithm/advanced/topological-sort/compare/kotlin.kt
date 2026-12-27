fun order(n: Int, rules: Array<IntArray>): List<Int> {
    val waiting = List(n) { mutableListOf<Int>() } // 그것을 기다리는 일들
    val left = IntArray(n) // 앞에 남은 일의 수
    for ((first, next) in rules) {
        waiting[first] += next
        left[next]++
    }
    val queue = ArrayDeque((0 until n).filter { left[it] == 0 })
    val order = mutableListOf<Int>()
    while (queue.isNotEmpty()) {
        val at = queue.removeFirst()
        order += at
        for (next in waiting[at]) if (--left[next] == 0) queue.addLast(next)
    }
    return order // n개보다 적으면 고리가 있다
}

fun main() {
    println(order(4, arrayOf(intArrayOf(0, 1), intArrayOf(0, 2), intArrayOf(1, 3), intArrayOf(2, 3))).joinToString(" "))
}
