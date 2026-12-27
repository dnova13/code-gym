import java.util.StringTokenizer

fun countWalks(grid: List<String>): Int {
    // <solve> return -1
    val map = grid.map { it.toCharArray() }
    fun walk(y: Int, x: Int, left: Int): Int { // left: 남은 칸 수
        if (map.getOrNull(y)?.getOrNull(x) != '.') return 0 // 밖이거나 막힌 칸
        if (⟦left == 1⟧) return 1 // 마지막 칸에 섰다
        map[y][x] = ⟦'#'⟧ // 밟은 칸을 막고
        val ways = walk(y + 1, x, left - 1) + walk(y - 1, x, left - 1) + walk(y, x + 1, left - 1) + walk(y, x - 1, left - 1)
        map[y][x] = ⟦'.'⟧ // 돌아가기 전에 되돌린다
        return ways
    }
    return walk(0, 0, ⟦grid.sumOf { row -> row.count { it == '.' } }⟧)
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val h = input.nextToken().toInt()
    val w = input.nextToken().toInt()
    val grid = List(h) { input.nextToken() }
    println(countWalks(grid))
}
