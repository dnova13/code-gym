import java.util.StringTokenizer

fun countPrimes(n: Int): Int {
    // <solve> return -1
    val crossed = BooleanArray(n + 1) // 소수가 아니라고 지운 수
    var count = 0
    for (p in 2..n) {
        if (⟦crossed[p]⟧) continue
        ⟦count++⟧ // 여기까지 안 지워졌으면 소수다
        for (x in ⟦p.toLong() * p⟧..n step ⟦p.toLong()⟧) crossed[x.toInt()] = true
    }
    return count
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    println(countPrimes(n))
}
