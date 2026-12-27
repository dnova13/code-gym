import java.util.StringTokenizer

fun commonBoss(x: Int, y: Int, nodes: Array<IntArray>): Int {
    // <solve> return -1
    var now = ⟦1⟧
    while (true) {
        val (value, left, right) = nodes[now - 1]
        now = when {
            ⟦x < value && y < value⟧ -> ⟦left⟧ // 둘 다 왼쪽에 있다
            ⟦x > value && y > value⟧ -> right // 둘 다 오른쪽에 있다
            else -> return ⟦value⟧ // 여기서 갈라진다
        }
    }
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val x = input.nextToken().toInt()
    val y = input.nextToken().toInt()
    val nodes = Array(n) { IntArray(3) { input.nextToken().toInt() } }
    println(commonBoss(x, y, nodes))
}
