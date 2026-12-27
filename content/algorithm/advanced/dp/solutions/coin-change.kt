import java.util.StringTokenizer

fun minCoins(amount: Int, unit: IntArray): Int {
    // <solve> return -1
    val best = IntArray(amount + 1) { ⟦amount + 1⟧ } // 답이 될 수 없는 큰 수
    best[0] = ⟦0⟧
    for (x in 1..amount) {
        for (c in unit) {
            if (⟦c <= x⟧) best[x] = minOf(best[x], ⟦best[x - c] + 1⟧)
        }
    }
    return if (best[amount] > amount) -1 else best[amount]
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val units = input.nextToken().toInt()
    val amount = input.nextToken().toInt()
    val unit = IntArray(units) { input.nextToken().toInt() }
    println(minCoins(amount, unit))
}
