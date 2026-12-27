import java.util.StringTokenizer

fun missingNumber(a: IntArray): Int {
    // <solve> return -1
    val last = a.size + 1L // L이 없으면 아래 곱셈이 넘친다
    return (⟦last * (last + 1) / 2⟧ - a.⟦sumOf⟧ { it.toLong() }).toInt()
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val a = IntArray(n) { input.nextToken().toInt() }
    println(missingNumber(a))
}
