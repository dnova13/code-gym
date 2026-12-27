import java.util.StringTokenizer

fun longestStreak(days: IntArray): Int {
    // <solve> return -1
    val set = days.⟦toHashSet()⟧
    var best = 0
    for (day in set) {
        if (⟦day - 1⟧ in set) continue // 시작하는 날에서만 센다
        var end = day
        while (⟦end + 1⟧ in set) end++
        best = maxOf(best, ⟦end - day + 1⟧)
    }
    return best
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val days = IntArray(n) { input.nextToken().toInt() }
    println(longestStreak(days))
}
