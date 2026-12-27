import java.util.StringTokenizer

fun closestPair(a: IntArray): Int {
    // <solve> return -1
    a.⟦sort()⟧
    var l = 0
    var r = ⟦a.lastIndex⟧
    var best = Int.MAX_VALUE
    while (l < r) {
        val sum = a[l] + a[r]
        best = minOf(best, kotlin.math.abs(sum))
        if (⟦sum > 0⟧) r-- else l++
    }
    return best
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val a = IntArray(n) { input.nextToken().toInt() }
    println(closestPair(a))
}
