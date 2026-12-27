import java.util.StringTokenizer

fun levelMax(tree: Array<IntArray>): List<Int> {
    // <solve> return emptyList()
    val best = mutableListOf<Int>()
    val queue = ArrayDeque(listOf(⟦0⟧))
    while (queue.isNotEmpty()) {
        var top = 0
        repeat(⟦queue.size⟧) { // 한 층만큼만 꺼낸다
            val (value, left, right) = tree[queue.⟦removeFirst()⟧]
            top = maxOf(top, value)
            if (left != -1) queue.⟦addLast(left)⟧
            if (right != -1) queue.addLast(right)
        }
        best += ⟦top⟧
    }
    return best
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val tree = Array(n) { IntArray(3) { input.nextToken().toInt() } }
    println(levelMax(tree).joinToString(" "))
}
