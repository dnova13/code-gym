import java.util.StringTokenizer

fun rangeSums(a: IntArray, queries: Array<IntArray>): IntArray {
    // <solve> return intArrayOf()
    val sums = IntArray(⟦a.size + 1⟧)
    for (i in a.indices) sums[i + 1] = ⟦sums[i] + a[i]⟧
    return IntArray(queries.size) { i ->
        val (l, r) = queries[i]
        ⟦sums[r] - sums[l - 1]⟧
    }
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val q = input.nextToken().toInt()
    val a = IntArray(n) { input.nextToken().toInt() }
    val queries = Array(q) { IntArray(2) { input.nextToken().toInt() } }
    println(rangeSums(a, queries).joinToString("\n"))
}
