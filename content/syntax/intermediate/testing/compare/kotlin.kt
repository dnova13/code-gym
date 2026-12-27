fun grade(score: Int): String {
    require(score in 0..100) { "점수는 0~100" }
    return if (score >= 90) "A" else if (score >= 80) "B" else "C"
}

fun check(name: String, actual: Any?, expected: Any?) {
    println(if (actual == expected) "통과 $name" else "실패 $name: $expected 이어야 하는데 $actual")
}

fun main() {
    // 표로 적기: 경계인 89와 90을 꼭 넣는다
    for ((score, want) in listOf(100 to "A", 90 to "A", 89 to "B", 80 to "B", 0 to "C")) {
        check("$score 점", grade(score), want)
    }
    // 예외가 나는지도 확인한다
    check("101점은 예외", runCatching { grade(101) }.isFailure, true)
}
