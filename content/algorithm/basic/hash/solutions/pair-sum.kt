import java.util.StringTokenizer

fun countPairs(target: Int, a: IntArray): Long {
    // <solve> return -1
    val seen = HashMap<Int, Int>()
    var count = 0L
    for (x in a) {
        count += seen[⟦target - x⟧] ?: ⟦0⟧
        seen.⟦merge⟧(x, 1, Int::plus)
    }
    return count
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val target = input.nextToken().toInt()
    val a = IntArray(n) { input.nextToken().toInt() }
    println(countPairs(target, a))
}
