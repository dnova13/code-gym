import java.time.LocalDate as Day // 별명
import kotlin.math.PI
import kotlin.math.sqrt

private const val RATE = 0.1 // 이 파일에서만 보인다

object Price { // 관련된 함수를 이름 하나로 묶기
    fun withTax(won: Int) = (won * (1 + RATE)).toInt()
}

fun main() {
    println(sqrt(16.0))
    println(PI > 3)
    println(Day.of(2026, 1, 30))
    println(Price.withTax(1000))
}
