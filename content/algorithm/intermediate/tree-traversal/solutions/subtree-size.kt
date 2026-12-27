import java.util.StringTokenizer

fun teamSizes(boss: IntArray): IntArray {
    // <solve> return intArrayOf()
    val size = IntArray(boss.size)
    for (i in ⟦boss.lastIndex⟧ ⟦downTo⟧ 1) { // 부하가 늘 뒤에 있으니 뒤에서부터 보면 부하가 먼저 끝난다
        size[⟦boss[i] - 1⟧] += ⟦size[i] + 1⟧ // 내 부하들과 나
    }
    return size
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val boss = IntArray(n) { input.nextToken().toInt() }
    println(teamSizes(boss).joinToString(" "))
}
