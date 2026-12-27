fun inorder(tree: Array<IntArray>): List<Int> {
    val out = mutableListOf<Int>()
    fun visit(node: Int) {
        if (node == -1) return
        visit(tree[node][0])
        out += node // 이 줄이 맨 위면 전위, 맨 아래면 후위
        visit(tree[node][1])
    }
    visit(0)
    return out
}

fun main() {
    println(inorder(arrayOf(intArrayOf(1, 2), intArrayOf(3, 4), intArrayOf(-1, -1), intArrayOf(-1, -1), intArrayOf(-1, -1))).joinToString(" "))
}
