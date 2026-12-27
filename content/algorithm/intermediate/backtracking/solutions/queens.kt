import java.util.StringTokenizer

fun countQueens(n: Int): Int {
    // <solve> return -1
    val column = BooleanArray(n)
    val sum = BooleanArray(⟦2 * n⟧) // 줄 + 칸이 같은 대각선
    val diff = BooleanArray(2 * n) // 줄 - 칸이 같은 대각선
    fun place(row: Int): Int {
        if (row == n) return ⟦1⟧
        var count = 0
        for (x in 0 until n) {
            if (column[x] || ⟦sum[row + x]⟧ || diff[row - x + n]) continue
            column[x] = true; sum[row + x] = true; diff[row - x + n] = true
            count += ⟦place(row + 1)⟧
            column[x] = ⟦false⟧; sum[row + x] = false; diff[row - x + n] = false
        }
        return count
    }
    return place(0)
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    println(countQueens(n))
}
