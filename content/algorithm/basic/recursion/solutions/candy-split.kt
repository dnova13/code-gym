import java.util.StringTokenizer

fun countSplits(n: Int, k: Int): Int {
    // <solve> return -1
    if (n == 0) return ⟦1⟧ // 딱 맞게 나눴다
    if (⟦n < 0 || k == 0⟧) return 0 // 넘쳤거나 쓸 수 있는 크기가 없다
    // k개짜리를 하나 만드는 경우 + 이제 안 만드는 경우
    return ⟦countSplits(n - k, k)⟧ + ⟦countSplits(n, k - 1)⟧
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val k = input.nextToken().toInt()
    println(countSplits(n, k))
}
