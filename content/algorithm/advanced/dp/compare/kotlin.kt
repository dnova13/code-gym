fun stairs(n: Int): Int {
    val ways = IntArray(n + 1) // ways[i]: i칸을 오르는 방법의 수
    ways[0] = 1
    for (i in 1..n) {
        ways[i] = ways[i - 1] + if (i >= 2) ways[i - 2] else 0 // 마지막에 한 칸 또는 두 칸
    }
    return ways[n]
}

fun main() {
    println(stairs(10))
}
