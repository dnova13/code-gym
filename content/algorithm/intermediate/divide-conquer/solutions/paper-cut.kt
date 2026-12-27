import java.util.StringTokenizer

fun countPapers(n: Int, g: Array<IntArray>): IntArray {
    // <solve> return intArrayOf()
    val count = IntArray(2)
    fun cut(y: Int, x: Int, size: Int) {
        val color = g[y][x]
        val same = (y until y + size).all { r -> (x until x + size).all { c -> ⟦g[r][c] == color⟧ } }
        if (same) {
            ⟦count[color]++⟧
            return
        }
        val half = ⟦size / 2⟧
        for (dy in 0..1) for (dx in 0..1) cut(⟦y + dy * half⟧, x + dx * half, half)
    }
    cut(0, 0, n)
    return count
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val g = Array(n) { IntArray(n) { input.nextToken().toInt() } }
    println(countPapers(n, g).joinToString(" "))
}
