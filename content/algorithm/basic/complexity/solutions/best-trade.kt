import java.util.StringTokenizer

fun bestTrade(prices: IntArray): Int {
    // <solve> return -1
    var cheapest = prices[0]
    var best = ⟦0⟧
    for (price in prices) {
        cheapest = ⟦minOf(cheapest, price)⟧
        best = maxOf(best, ⟦price - cheapest⟧)
    }
    return best
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val prices = IntArray(n) { input.nextToken().toInt() }
    println(bestTrade(prices))
}
