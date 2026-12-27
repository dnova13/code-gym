fun power(base: Int, exp: Int): Int {
    if (exp == 0) return 1 // 멈추는 조건
    val half = power(base, exp / 2) // 절반으로 줄인다
    return if (exp % 2 == 0) half * half else half * half * base
}

fun main() {
    println(power(3, 13))
}
