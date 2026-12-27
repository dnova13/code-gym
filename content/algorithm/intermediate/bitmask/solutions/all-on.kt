import java.util.StringTokenizer

fun fewestSwitches(n: Int, switches: List<String>): Int {
    // <solve> return -1
    val light = switches.map { it.toInt(⟦2⟧) } // 2진수로 읽는다
    val all = ⟦(1 shl n) - 1⟧ // n개가 모두 켜진 모습
    var best = -1
    for (pick in 0 until ⟦(1 shl light.size)⟧) { // 누를 스위치를 고르는 모든 방법
        var on = 0
        for (i in light.indices) {
            if (⟦pick shr i and 1 == 1⟧) on = on ⟦xor⟧ light[i] // 켜진 것은 꺼지고 꺼진 것은 켜진다
        }
        val count = pick.countOneBits()
        if (on == all && (best < 0 || count < best)) best = count
    }
    return best
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val m = input.nextToken().toInt()
    val switches = List(m) { input.nextToken() }
    println(fewestSwitches(n, switches))
}
