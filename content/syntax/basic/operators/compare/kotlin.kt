import kotlin.math.pow

fun main() {
    println("${7 / 2} ${7 / 2.0} ${7 % 3} ${(-7).mod(3)}")
    println(2.0.pow(3))

    val a = listOf(1, 2)
    val b = listOf(1, 2)
    println("${a == b} ${a === b}")   // 내용 비교, 같은 객체인지

    val n = 5
    println(if (n % 2 == 0) "짝수" else "홀수")
    println(n in 1..10)                // 범위 안에 있는지
    println(5 and 3)                   // 비트 계산: 1
}
