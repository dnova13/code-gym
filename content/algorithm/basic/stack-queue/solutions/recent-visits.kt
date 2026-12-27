import java.util.StringTokenizer

fun recentVisits(span: Int, times: IntArray): IntArray {
    // <solve> return intArrayOf()
    val recent = ArrayDeque<Int>()
    return IntArray(times.size) { i ->
        recent.⟦addLast⟧(times[i])
        while (recent.first() < ⟦times[i] - span⟧) recent.⟦removeFirst()⟧
        recent.⟦size⟧
    }
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val span = input.nextToken().toInt()
    val times = IntArray(n) { input.nextToken().toInt() }
    println(recentVisits(span, times).joinToString(" "))
}
