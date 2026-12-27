import java.util.StringTokenizer

fun pack(limit: Int, items: Array<IntArray>): Int {
    // <solve> return -1
    val best = IntArray(limit + 1) // best[w]: 무게 w까지 담을 때의 가장 큰 가치
    for ((weight, value) in items) {
        for (w in ⟦limit downTo weight⟧) { // 큰 쪽부터 채워야 한 번만 담는다
            best[w] = maxOf(⟦best[w]⟧, ⟦best[w - weight] + value⟧)
        }
    }
    return best[⟦limit⟧]
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val limit = input.nextToken().toInt()
    val items = Array(n) { IntArray(2) { input.nextToken().toInt() } }
    println(pack(limit, items))
}
