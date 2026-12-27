import java.util.StringTokenizer

fun maxMeetings(rows: Array<IntArray>): Int {
    // <solve> return -1
    var count = 0
    var free = 0 // 회의실이 비는 시각
    for ((start, end) in rows.⟦sortedBy⟧ { ⟦it[1]⟧ }) {
        if (⟦start >= free⟧) {
            count++
            free = ⟦end⟧
        }
    }
    return count
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val rows = Array(n) { IntArray(2) { input.nextToken().toInt() } }
    println(maxMeetings(rows))
}
