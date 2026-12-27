import java.util.StringTokenizer

fun loopLength(next: IntArray): Int {
    // <solve> return -1
    var slow = 0
    var fast = 0
    do {
        if (fast == -1 || ⟦next[fast] == -1⟧) return 0 // 밖으로 나갔다
        slow = next[slow]
        fast = ⟦next[next[fast]]⟧
    } while (⟦slow != fast⟧)

    var count = 1
    var at = next[slow]
    while (at != ⟦slow⟧) {
        at = next[at]
        count++
    }
    return count
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val next = IntArray(n) { input.nextToken().toInt() }
    println(loopLength(next))
}
