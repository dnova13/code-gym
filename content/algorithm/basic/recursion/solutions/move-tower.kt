import java.util.StringTokenizer

fun moveTower(n: Int): List<String> {
    // <solve> return emptyList()
    val moves = mutableListOf<String>()
    fun move(count: Int, from: Int, to: Int) {
        if (count == ⟦0⟧) return
        val rest = ⟦6 - from - to⟧ // 남는 막대
        move(count - 1, from, ⟦rest⟧)
        moves += "$from>$to"
        move(count - 1, ⟦rest⟧, to)
    }
    move(n, 1, 3)
    return moves
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    println(moveTower(n).joinToString("\n"))
}
