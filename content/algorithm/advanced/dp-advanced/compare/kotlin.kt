fun longestGrowth(a: IntArray): Int {
    val dp = IntArray(a.size) { 1 } // dp[i]: a[i]로 끝나는 가장 긴 길이. 나 혼자면 1
    for (i in a.indices) {
        for (j in 0 until i) { // 앞에 있는 더 작은 값 뒤에 붙는다
            if (a[j] < a[i]) dp[i] = maxOf(dp[i], dp[j] + 1)
        }
    }
    return dp.max()
}

fun main() {
    val a = intArrayOf(3, 1, 4, 1, 5, 9, 2, 6)
    println(longestGrowth(a))
}
