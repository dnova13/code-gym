import java.util.StringTokenizer

fun isSearchTree(nodes: Array<IntArray>): Boolean {
    // <solve> return false
    val stack = ArrayDeque<Int>()
    var before = Long.MIN_VALUE // 바로 앞에 본 값
    var now = 1
    while (now != 0 || stack.isNotEmpty()) {
        while (now != 0) { // 왼쪽 끝까지 내려가며 쌓는다
            stack += now
            now = ⟦nodes[now - 1][1]⟧
        }
        val (value, _, right) = nodes[stack.removeLast() - 1]
        if (⟦value <= before⟧) return false // 왼쪽 → 나 → 오른쪽 순서로 늘 커져야 한다
        before = ⟦value⟧.toLong()
        now = ⟦right⟧
    }
    return true
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val nodes = Array(n) { IntArray(3) { input.nextToken().toInt() } }
    println(if (isSearchTree(nodes)) "yes" else "no")
}
