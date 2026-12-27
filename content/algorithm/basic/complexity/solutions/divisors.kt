import java.util.StringTokenizer

fun countDivisors(x: Long): Int {
    // <solve> return -1
    var count = 0
    var d = 1L
    while (⟦d * d <= x⟧) {
        if (x % d == 0L) {
            count += if (⟦d * d == x⟧) 1 else ⟦2⟧
        }
        d++
    }
    return count
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val x = input.nextToken().toLong()
    println(countDivisors(x))
}
