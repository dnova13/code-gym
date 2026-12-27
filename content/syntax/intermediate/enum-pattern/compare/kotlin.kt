enum class Level(val score: Int) { // 값을 함께 둘 수 있다
    LOW(1), HIGH(10);
    fun next() = entries.getOrElse(ordinal + 1) { this }
}

sealed interface Shape // 종류가 이 파일에 모두 있다
data class Circle(val r: Int) : Shape
data class Rect(val w: Int, val h: Int) : Shape
data object Empty : Shape

fun area(s: Shape): Int = when (s) { // else가 없어도 된다. 빠뜨리면 컴파일 에러
    is Circle -> 3 * s.r * s.r
    is Rect -> s.w * s.h
    Empty -> 0
}

fun main() {
    println("${Level.LOW.next()} ${Level.HIGH.score} ${Level.valueOf("LOW")}")
    println(listOf(Circle(2), Rect(3, 4), Empty).map { area(it) })
    val n = 15
    println(when { n < 10 -> "작음"; n in 10..19 -> "십대"; else -> "큼" })
}
