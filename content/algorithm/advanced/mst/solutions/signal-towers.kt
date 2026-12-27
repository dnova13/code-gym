import java.util.StringTokenizer

fun connectTowers(spots: Array<IntArray>): Int {
    // <solve> return -1
    val n = spots.size
    val cost = IntArray(n) { Int.MAX_VALUE } // 덩어리에서 그 탑까지의 가장 싼 선 하나
    val joined = BooleanArray(n)
    cost[0] = ⟦0⟧
    var total = 0
    repeat(n) {
        var at = -1
        for (i in 0 until n) if (⟦!joined[i]⟧ && (at == -1 || cost[i] < cost[at])) at = i
        joined[at] = ⟦true⟧
        total += ⟦cost[at]⟧
        for (i in 0 until n) {
            val line = kotlin.math.abs(spots[at][0] - spots[i][0]) + kotlin.math.abs(spots[at][1] - spots[i][1])
            cost[i] = minOf(cost[i], ⟦line⟧) // 합이 아니라 선 하나
        }
    }
    return total
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val spots = Array(n) { IntArray(2) { input.nextToken().toInt() } }
    println(connectTowers(spots))
}
