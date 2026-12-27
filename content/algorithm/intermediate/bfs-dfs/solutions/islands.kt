import java.util.StringTokenizer

fun countIslands(h: Int, w: Int, g: Array<IntArray>): Int {
    // <solve> return -1
    var count = 0
    val stack = ArrayDeque<Int>()
    for (start in 0 until h * w) {
        if (g[start / w][start % w] == 0) continue
        ⟦count++⟧
        g[start / w][start % w] = 0 // 들른 땅은 바다로 바꾼다
        stack.addLast(start)
        while (⟦stack.isNotEmpty()⟧) {
            val at = stack.⟦removeLast()⟧
            val (y, x) = at / w to at % w
            for ((ny, nx) in listOf(y to x + 1, y + 1 to x, y to x - 1, y - 1 to x)) {
                if (ny !in 0 until h || nx !in 0 until w || g[ny][nx] == 0) continue
                g[ny][nx] = ⟦0⟧
                stack.addLast(ny * w + nx)
            }
        }
    }
    return count
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val h = input.nextToken().toInt()
    val w = input.nextToken().toInt()
    val g = Array(h) { IntArray(w) { input.nextToken().toInt() } }
    println(countIslands(h, w, g))
}
