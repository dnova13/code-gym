import java.util.StringTokenizer

fun powerMod(a: Int, b: Int, m: Int): Int {
    // <solve> return -1
    var result = ⟦1L % m⟧
    var base = a.toLong() % m
    var rest = b
    while (rest > 0) {
        if (⟦rest % 2 == 1⟧) result = result * base % m // 홀수면 하나를 꺼내 곱한다
        base = ⟦base * base % m⟧ // 밑을 제곱하면 지수가 반이 된다
        ⟦rest /= 2⟧
    }
    return result.toInt()
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val a = input.nextToken().toInt()
    val b = input.nextToken().toInt()
    val m = input.nextToken().toInt()
    println(powerMod(a, b, m))
}
