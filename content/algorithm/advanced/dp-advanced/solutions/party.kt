import java.util.StringTokenizer

fun bestParty(boss: IntArray, joy: IntArray): Int {
    // <solve> return -1
    val come = joy.copyOf() // 내가 올 때, 내 아래의 가장 큰 합
    val stay = IntArray(boss.size) // 내가 안 올 때
    for (i in boss.lastIndex downTo 1) { // 부하가 늘 뒤에 있으니 부하부터 정해진다
        val up = ⟦boss[i] - 1⟧
        come[up] += ⟦stay[i]⟧ // 상사가 오면 나는 못 온다
        stay[up] += ⟦maxOf(come[i], stay[i])⟧ // 상사가 안 오면 나는 마음대로
    }
    return maxOf(come[0], stay[0])
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val boss = IntArray(n) { input.nextToken().toInt() }
    val joy = IntArray(n) { input.nextToken().toInt() }
    println(bestParty(boss, joy))
}
