import java.util.StringTokenizer

fun sortScores(a: IntArray): IntArray {
    // <solve> return intArrayOf()
    val count = IntArray(⟦101⟧) // count[점수]: 그 점수가 몇 번 나왔나
    for (x in a) ⟦count[x]++⟧
    val sorted = IntArray(a.size)
    var size = 0
    for (score in 0..100) {
        ⟦repeat⟧(⟦count[score]⟧) { sorted[size++] = score }
    }
    return sorted
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val a = IntArray(n) { input.nextToken().toInt() }
    println(sortScores(a).joinToString(" "))
}
