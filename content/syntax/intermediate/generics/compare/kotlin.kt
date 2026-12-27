class Box<T>(val value: T) {
    fun <R> map(f: (T) -> R) = Box(f(value)) // 메서드에만 있는 타입 인자
}

fun <T : Comparable<T>> biggest(items: List<T>): T { // 비교할 수 있는 타입만
    var best = items[0]
    for (item in items) if (item > best) best = item
    return best
}

interface Source<out T> { fun next(): T } // out: 꺼내기만 한다. Source<Int>를 Source<Any>로 쓸 수 있다

inline fun <reified T> List<Any>.only(): List<T> = filterIsInstance<T>() // 실행할 때도 T를 안다

fun main() {
    println(Box(3).map { "숫자 $it" }.value)
    println("${biggest(listOf(3, 9, 4))} ${biggest(listOf("b", "a"))}")
    val source: Source<Any> = object : Source<Int> { override fun next() = 7 }
    println(source.next())
    println(listOf(1, "a", 2).only<Int>())
}
