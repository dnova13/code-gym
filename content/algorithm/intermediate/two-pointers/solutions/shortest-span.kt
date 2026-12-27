import java.util.StringTokenizer

fun shortestSpan(target: Int, a: IntArray): Int {
    // <solve> return -1
    var l = 0
    var sum = 0
    var best = Int.MAX_VALUE
    for (r in a.indices) {
        sum += ⟦a[r]⟧
        while (⟦sum >= target⟧) {
            best = minOf(best, ⟦r - l + 1⟧)
            sum -= ⟦a[l++]⟧
        }
    }
    return if (best == Int.MAX_VALUE) 0 else best
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val target = input.nextToken().toInt()
    val a = IntArray(n) { input.nextToken().toInt() }
    println(shortestSpan(target, a))
}
