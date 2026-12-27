import java.util.StringTokenizer

fun shortestTour(n: Int, dist: Array<IntArray>): Int {
    // <solve> return -1
    val full = 1 shl n
    val far = 1_000_000_000
    val dp = Array(full) { IntArray(n) { far } } // dp[들른 곳들][지금 있는 곳]: 가장 짧은 거리
    dp[⟦1⟧][0] = 0 // 0번 집에만 들렀다
    for (seen in 1 until full) {
        for (now in 0 until n) {
            if (dp[seen][now] == far) continue
            for (to in 0 until n) {
                if (⟦seen shr to and 1 == 1⟧) continue // 이미 들렀다
                val next = dp[⟦seen or (1 shl to)⟧]
                next[to] = minOf(next[to], dp[seen][now] + ⟦dist[now][to]⟧)
            }
        }
    }
    return dp[⟦full - 1⟧].min()
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val dist = Array(n) { IntArray(n) { input.nextToken().toInt() } }
    println(shortestTour(n, dist))
}
