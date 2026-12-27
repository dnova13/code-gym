import java.util.StringTokenizer

fun addRanges(n: Int, gifts: Array<IntArray>): IntArray {
    // <solve> return intArrayOf()
    val diff = IntArray(n + 1) // diff[i]: 바로 앞 칸보다 얼마나 늘었나
    for ((left, right, value) in gifts) {
        diff[left - 1] ⟦+=⟧ value
        diff[⟦right⟧] ⟦-=⟧ value // 구간이 끝난 다음 칸에서 되돌린다
    }
    for (i in 1 until n) diff[i] += ⟦diff[i - 1]⟧
    return diff.copyOf(n)
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val q = input.nextToken().toInt()
    val gifts = Array(q) { IntArray(3) { input.nextToken().toInt() } }
    println(addRanges(n, gifts).joinToString(" "))
}
