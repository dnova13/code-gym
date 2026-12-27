import java.util.StringTokenizer

fun spiral(h: Int, w: Int, g: Array<IntArray>): IntArray {
    // <solve> return intArrayOf()
    val out = IntArray(h * w)
    var k = 0
    var top = 0
    var bottom = h - 1
    var left = 0
    var right = w - 1
    while (⟦top <= bottom && left <= right⟧) {
        for (x in left..right) out[k++] = g[top][x]
        ⟦top++⟧
        for (y in top..bottom) out[k++] = g[y][⟦right⟧]
        right--
        if (⟦top <= bottom⟧) for (x in right downTo left) out[k++] = g[bottom][x]
        bottom--
        if (left <= right) for (y in ⟦bottom downTo top⟧) out[k++] = g[y][left]
        left++
    }
    return out
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val h = input.nextToken().toInt()
    val w = input.nextToken().toInt()
    val g = Array(h) { IntArray(w) { input.nextToken().toInt() } }
    println(spiral(h, w, g).joinToString(" "))
}
