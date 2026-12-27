import java.util.StringTokenizer

fun groupsAfter(n: Int, bridges: Array<IntArray>): IntArray {
    // <solve> return intArrayOf()
    val parent = IntArray(n + 1) { it }
    fun find(start: Int): Int { // 무리의 대표. 지나간 길을 줄여 둔다
        var x = start
        while (parent[x] != x) {
            parent[x] = parent[parent[x]]
            x = parent[x]
        }
        return x
    }
    val answer = IntArray(bridges.size)
    var groups = ⟦n⟧ // 다리가 모두 끊긴 마지막 모습에서 시작한다
    for (i in ⟦bridges.indices.reversed()⟧) {
        answer[i] = ⟦groups⟧ // i번까지 끊긴 모습
        val (a, b) = bridges[i].map { find(it) }
        if (⟦a != b⟧) { // 시간을 거꾸로 돌리면 끊는 것이 잇는 것이 된다
            parent[a] = ⟦b⟧
            groups--
        }
    }
    return answer
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val m = input.nextToken().toInt()
    val bridges = Array(m) { IntArray(2) { input.nextToken().toInt() } }
    println(groupsAfter(n, bridges).joinToString(" "))
}
