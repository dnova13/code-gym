import java.util.StringTokenizer

fun lonelyPair(a: IntArray): IntArray {
    // <solve> return intArrayOf()
    val mixed = a.reduce { x, y -> ⟦x xor y⟧ } // 두 번호의 XOR만 남는다
    val bit = ⟦mixed and -mixed⟧ // 두 번호가 다른 비트 하나
    val first = a.filter { ⟦it and bit⟧ != 0 }.reduce { x, y -> x xor y }
    val second = ⟦mixed xor first⟧
    return intArrayOf(minOf(first, second), maxOf(first, second))
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val a = IntArray(n) { input.nextToken().toInt() }
    println(lonelyPair(a).joinToString(" "))
}
