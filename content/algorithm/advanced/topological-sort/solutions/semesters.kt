import java.util.StringTokenizer

fun minSemesters(n: Int, rules: Array<IntArray>): Int {
    // <solve> return -1
    val waiting = List(n) { mutableListOf<Int>() }
    val left = IntArray(n) // 앞에 남은 과목 수
    for ((a, b) in rules) {
        waiting[a] += ⟦b⟧
        left[⟦b⟧]++
    }
    var now = (0 until n).filter { ⟦left[it] == 0⟧ } // 이번 학기에 듣는 과목
    var count = 0
    var done = 0
    while (now.isNotEmpty()) {
        count++
        done += ⟦now.size⟧
        val next = mutableListOf<Int>()
        for (at in now) {
            for (b in waiting[at]) if (⟦--left[b] == 0⟧) next += b
        }
        now = ⟦next⟧
    }
    return if (⟦done == n⟧) count else -1
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val m = input.nextToken().toInt()
    val rules = Array(m) { IntArray(2) { input.nextToken().toInt() } }
    println(minSemesters(n, rules))
}
