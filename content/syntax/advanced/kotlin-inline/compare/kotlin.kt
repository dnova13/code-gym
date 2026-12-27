inline fun <T> measure(name: String, block: () -> T): T {
    println("$name 시작") // 이 줄들이 부르는 자리에 붙는다
    return block()
}

inline fun <reified T> describe(value: Any): String = // T를 실행 중에도 안다
    if (value is T) "${T::class.simpleName} 맞음" else "${T::class.simpleName} 아님"

fun findFirstEven(nums: List<Int>): Int? {
    nums.forEach { if (it % 2 == 0) return it } // 바깥 함수를 끝낸다
    return null
}

inline fun later(crossinline block: () -> Unit): () -> Unit = { // 나중에 실행되므로 return을 막는다
    println("준비")
    block()
}

fun main() {
    println(measure("계산") { 1 + 2 })
    println("${describe<String>("글")} ${describe<Int>("글")}")
    println("${findFirstEven(listOf(1, 4, 6))} ${findFirstEven(listOf(1))}")
    later { println("실행") }()
}
