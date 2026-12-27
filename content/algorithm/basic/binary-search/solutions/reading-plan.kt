import java.util.StringTokenizer

/** 하루 최대 limit쪽일 때 걸리는 날짜 */
fun daysNeeded(pages: IntArray, limit: Int): Int {
    var days = 1
    var today = 0
    for (p in pages) {
        if (today + p > limit) {
            days++
            today = 0
        }
        today += p
    }
    return days
}

fun smallestLimit(pages: IntArray, d: Int): Int {
    // <solve> return 0
    var lo = ⟦pages.max()⟧
    var hi = pages.sum()
    while (lo < hi) {
        val mid = lo + (hi - lo) / 2
        if (⟦daysNeeded(pages, mid) <= d⟧) hi = mid else lo = ⟦mid + 1⟧
    }
    return lo
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val d = input.nextToken().toInt()
    println(smallestLimit(IntArray(n) { input.nextToken().toInt() }, d))
}
