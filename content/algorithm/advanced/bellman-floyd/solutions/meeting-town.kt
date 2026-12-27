import java.util.StringTokenizer

fun meetingTown(n: Int, roads: Array<IntArray>): IntArray {
    // <solve> return intArrayOf()
    val d = Array(n) { i -> IntArray(n) { j -> if (i == j) ⟦0⟧ else 1_000_000 } } // 답보다 큰 수
    for ((a, b, time) in roads) {
        d[a][b] = ⟦minOf(d[a][b], time)⟧
        d[b][a] = d[a][b]
    }
    for (⟦k⟧ in 0 until n) { // 거쳐 가는 마을이 맨 바깥
        for (i in 0 until n) for (j in 0 until n) {
            d[i][j] = minOf(d[i][j], ⟦d[i][k] + d[k][j]⟧)
        }
    }
    val town = (0 until n).⟦minBy⟧ { d[it].max() } // 여럿이면 앞의 것
    return intArrayOf(town, d[town].max())
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val m = input.nextToken().toInt()
    val roads = Array(m) { IntArray(3) { input.nextToken().toInt() } }
    println(meetingTown(n, roads).joinToString(" "))
}
