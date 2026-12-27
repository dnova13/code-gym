import java.util.StringTokenizer

fun longestBalanced(days: IntArray): Int {
    // <solve> return -1
    val first = hashMapOf(⟦0 to 0⟧) // 합이 처음 나온 자리
    var sum = 0
    var best = 0
    for ((i, day) in days.withIndex()) {
        sum += if (day == 1) 1 else ⟦-1⟧
        val start = first.⟦getOrPut⟧(sum) { i + 1 }
        best = maxOf(best, ⟦i + 1 - start⟧)
    }
    return best
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val days = IntArray(n) { input.nextToken().toInt() }
    println(longestBalanced(days))
}
