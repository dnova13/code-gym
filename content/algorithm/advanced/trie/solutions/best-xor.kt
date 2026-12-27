import java.util.StringTokenizer

fun bestXor(a: IntArray): Int {
    // <solve> return -1
    val next = IntArray(2 * (30 * a.size + 1)) // next[2 * 노드 + 비트]: 아래 노드의 번호. 0은 없음
    var size = 1
    var best = 0
    for (x in a) {
        var node = 0
        for (bit in ⟦29 downTo 0⟧) { // 넣기
            val at = 2 * node + (x shr bit and 1)
            if (next[at] == 0) next[at] = ⟦size++⟧
            node = next[at]
        }
        node = 0
        var value = 0
        for (bit in 29 downTo 0) { // 다른 비트 쪽으로 내려가기
            val mine = x shr bit and 1
            val other = next[2 * node + ⟦(1 - mine)⟧]
            if (other != 0) value = value or ⟦(1 shl bit)⟧
            node = if (other != 0) other else ⟦next[2 * node + mine]⟧
        }
        best = maxOf(best, value)
    }
    return best
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val a = IntArray(n) { input.nextToken().toInt() }
    println(bestXor(a))
}
