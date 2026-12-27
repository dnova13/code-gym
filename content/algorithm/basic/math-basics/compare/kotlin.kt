fun primeFactors(n: Int): List<Int> {
    val factors = mutableListOf<Int>()
    var rest = n // 매개변수는 바꿀 수 없어서 따로 둔다
    var p = 2
    while (p * p <= rest) { // √n까지만 본다
        while (rest % p == 0) { // 나누어떨어지는 동안 계속 나눈다
            factors += p
            rest /= p
        }
        p++
    }
    if (rest > 1) factors += rest // 남은 수도 소수다
    return factors
}

fun main() {
    val n = 360
    println(primeFactors(n).joinToString(" "))
}
