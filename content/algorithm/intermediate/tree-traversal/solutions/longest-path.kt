import java.util.StringTokenizer

fun longestPath(tree: Array<IntArray>): Int {
    // <solve> return -1
    var best = 0
    fun height(node: Int): Int { // 아래로 가장 긴 길의 노드 수
        if (node == -1) return ⟦0⟧
        val left = height(tree[node][0])
        val right = height(tree[node][1])
        best = maxOf(best, ⟦left + right⟧)
        return ⟦1 + maxOf(left, right)⟧
    }
    height(0)
    return ⟦best⟧
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val tree = Array(n) { IntArray(2) { input.nextToken().toInt() } }
    println(longestPath(tree))
}
