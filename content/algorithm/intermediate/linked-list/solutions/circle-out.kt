import java.util.StringTokenizer

fun circleOut(n: Int, k: Int): IntArray {
    // <solve> return intArrayOf()
    val next = IntArray(n) { ⟦(it + 1) % n⟧ } // 마지막은 처음으로 이어진다
    var prev = n - 1
    return IntArray(n) {
        repeat(k - 1) { prev = ⟦next[prev]⟧ }
        val gone = next[prev]
        next[prev] = ⟦next[gone]⟧ // 건너뛰게 이으면 빠진다
        gone + 1
    }
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val k = input.nextToken().toInt()
    println(circleOut(n, k).joinToString(" "))
}
