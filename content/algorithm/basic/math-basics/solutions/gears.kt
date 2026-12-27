import java.util.StringTokenizer

fun meetAgain(a: Int, b: Int): Long {
    // <solve> return -1
    tailrec fun gcd(x: Int, y: Int): Int = if (⟦y == 0⟧) x else gcd(y, ⟦x % y⟧)
    return (a / gcd(a, b)).⟦toLong()⟧ * b // 곱하기 전에 Long으로 바꾼다
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val a = input.nextToken().toInt()
    val b = input.nextToken().toInt()
    println(meetAgain(a, b))
}
