fun String.shout() = uppercase() + "!"                  // 확장 함수
val String.vowels get() = count { it in "aeiou" }       // 확장 속성
fun <T> List<T>.second(): T? = getOrNull(1)
infix fun Int.pow(n: Int): Int = (1..n).fold(1) { acc, _ -> acc * this } // 가운데에 적는 함수

inline fun <T> logged(name: String, block: () -> T): T { // 앞뒤에 일을 더한다
    println("$name 시작")
    return block().also { println("$name 끝: $it") }
}

fun main() {
    println("${"hi".shout()} ${"education".vowels} ${listOf(1, 2).second()} ${2 pow 5}")
    logged("계산") { 1 + 2 }

    val user = buildString { // 받는 객체가 있는 람다
        append("kim")
        append(" 20")
    }
    println(user)
}
