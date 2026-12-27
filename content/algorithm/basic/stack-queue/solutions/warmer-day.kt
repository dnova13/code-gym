import java.util.StringTokenizer

fun daysToWait(temps: IntArray): IntArray {
    // <solve> return intArrayOf()
    val wait = IntArray(temps.size)
    val open = ArrayDeque<Int>() // 아직 답을 못 찾은 날의 번호
    for (i in temps.indices) {
        while (open.isNotEmpty() && ⟦temps[open.last()] < temps[i]⟧) {
            val day = open.⟦removeLast()⟧
            wait[day] = ⟦i - day⟧
        }
        open.addLast(⟦i⟧)
    }
    return wait
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val temps = IntArray(n) { input.nextToken().toInt() }
    println(daysToWait(temps).joinToString(" "))
}
