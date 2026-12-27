import java.util.StringTokenizer

fun ranking(rows: Array<IntArray>): List<Int> {
    // <solve> return emptyList()
    return rows.indices
        .⟦sortedWith⟧(compareBy({ ⟦-rows[it][0]⟧ }, { rows[it][⟦1⟧] }, { it }))
        .map { ⟦it + 1⟧ }
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val rows = Array(n) { IntArray(2) { input.nextToken().toInt() } }
    println(ranking(rows).joinToString(" "))
}
