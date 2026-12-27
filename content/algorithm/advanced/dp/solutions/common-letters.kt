import java.util.StringTokenizer

fun commonLength(a: String, b: String): Int {
    // <solve> return -1
    val len = Array(a.length + 1) { IntArray(b.length + 1) }
    for (i in 1..a.length) {
        for (j in 1..b.length) {
            len[i][j] =
                if (⟦a[i - 1] == b[j - 1]⟧) ⟦len[i - 1][j - 1] + 1⟧
                else maxOf(⟦len[i - 1][j]⟧, len[i][j - 1])
        }
    }
    return ⟦len[a.length][b.length]⟧
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val a = input.nextToken()
    val b = input.nextToken()
    println(commonLength(a, b))
}
