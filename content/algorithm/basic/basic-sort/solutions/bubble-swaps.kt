import java.util.StringTokenizer

fun countSwaps(a: IntArray): Int {
    // <solve> return -1
    var swaps = 0
    for (end in a.lastIndex downTo 1) {
        for (i in 0 until ⟦end⟧) {
            if (⟦a[i] > a[i + 1]⟧) {
                a[i] = a[i + 1].also { ⟦a[i + 1] = a[i]⟧ }
                swaps++
            }
        }
    }
    return swaps
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val a = IntArray(n) { input.nextToken().toInt() }
    println(countSwaps(a))
}
