import java.util.StringTokenizer

fun uniqueRun(s: String): Int {
    // <solve> return -1
    val last = HashMap<Char, Int>() // 글자가 마지막으로 나온 자리
    var l = 0
    var best = 0
    for ((r, c) in s.withIndex()) {
        l = ⟦maxOf⟧(l, (last[c] ?: -1) + 1)
        last[c] = ⟦r⟧
        best = maxOf(best, ⟦r - l + 1⟧)
    }
    return best
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val s = input.nextToken()
    println(uniqueRun(s))
}
