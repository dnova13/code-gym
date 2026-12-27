import java.util.StringTokenizer

fun finishTime(time: IntArray, rules: Array<IntArray>): Int {
    // <solve> return -1
    val n = time.size
    val after = List(n + 1) { mutableListOf<Int>() }
    val left = IntArray(n + 1) // 아직 안 끝난 앞일의 수
    val start = IntArray(n + 1) // 시작할 수 있는 가장 이른 때
    for ((a, b) in rules) {
        after[a] += b
        left[b]++
    }
    val ready = ArrayDeque((1..n).filter { ⟦left[it] == 0⟧ })
    var answer = 0
    while (ready.isNotEmpty()) {
        val now = ready.removeFirst()
        val end = ⟦start[now] + time[now - 1]⟧
        answer = maxOf(answer, end)
        for (next in after[now]) {
            start[next] = ⟦maxOf(start[next], end)⟧ // 가장 늦게 끝나는 앞일을 기다린다
            if (⟦--left[next] == 0⟧) ready += next
        }
    }
    return answer
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val m = input.nextToken().toInt()
    val time = IntArray(n) { input.nextToken().toInt() }
    val rules = Array(m) { IntArray(2) { input.nextToken().toInt() } }
    println(finishTime(time, rules))
}
