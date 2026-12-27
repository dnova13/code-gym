import java.util.StringTokenizer

fun countPeaks(a: IntArray): Int {
    // <solve> return -1
    return (⟦1⟧ until ⟦a.size - 1⟧).⟦count⟧ { ⟦a[it - 1] < a[it] && a[it] > a[it + 1]⟧ } // 양쪽 끝은 뺀다
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val a = IntArray(n) { input.nextToken().toInt() }
    println(countPeaks(a))
}
