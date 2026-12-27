import java.util.StringTokenizer

fun takeSeats(n: Int, ks: IntArray): List<Int> {
    // <solve> return emptyList()
    var size = 1
    while (size < n) size *= 2
    val empty = IntArray(2 * size) // 칸마다 그 아래의 빈자리 수
    for (i in 0 until n) empty[size + i] = 1
    for (i in size - 1 downTo 1) empty[i] = ⟦empty[2 * i] + empty[2 * i + 1]⟧
    return ks.map {
        var k = it
        var at = 1
        ⟦empty[at]--⟧
        while (⟦at < size⟧) {
            at *= 2 // 왼쪽 아래로
            if (⟦empty[at] < k⟧) {
                k -= ⟦empty[at]⟧
                at++ // 오른쪽으로
            }
            empty[at]--
        }
        ⟦at - size + 1⟧
    }
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val q = input.nextToken().toInt()
    val ks = IntArray(q) { input.nextToken().toInt() }
    println(takeSeats(n, ks).joinToString("\n"))
}
