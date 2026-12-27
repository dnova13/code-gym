import java.util.PriorityQueue
import java.util.StringTokenizer

fun smallestOrder(n: Int, rules: Array<IntArray>): List<Int> {
    // <solve> return emptyList()
    val waiting = List(n) { mutableListOf<Int>() }
    val left = IntArray(n)
    for ((a, b) in rules) {
        waiting[a] += b
        ⟦left[b]++⟧
    }
    val ready = ⟦PriorityQueue⟧<Int>() // 항상 가장 작은 번호가 나온다
    for (i in 0 until n) if (left[i] == 0) ready.add(i)
    val order = mutableListOf<Int>()
    while (ready.isNotEmpty()) {
        val at = ⟦ready.poll()⟧
        order += at
        for (b in waiting[at]) if (⟦--left[b] == 0⟧) ready.add(b)
    }
    return if (⟦order.size == n⟧) order else listOf(-1)
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val m = input.nextToken().toInt()
    val rules = Array(m) { IntArray(2) { input.nextToken().toInt() } }
    println(smallestOrder(n, rules).joinToString(" "))
}
