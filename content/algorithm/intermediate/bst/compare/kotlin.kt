class Node(val value: Int, var left: Node? = null, var right: Node? = null)

/** 넣은 뒤의 맨 위 노드를 돌려준다 */
fun insert(node: Node?, value: Int): Node {
    if (node == null) return Node(value)
    if (value < node.value) node.left = insert(node.left, value) // 작으면 왼쪽
    else node.right = insert(node.right, value) // 크면 오른쪽
    return node
}

/** 왼쪽 → 나 → 오른쪽 순서로 적으면 정렬된 순서가 된다 */
fun walk(node: Node?): List<Int> =
    if (node == null) emptyList() else walk(node.left) + node.value + walk(node.right)

fun sortedOrder(a: IntArray): List<Int> {
    var root: Node? = null
    for (x in a) root = insert(root, x)
    return walk(root)
}

fun main() {
    val a = intArrayOf(5, 3, 8, 1, 4)
    println(sortedOrder(a).joinToString(" "))
}
