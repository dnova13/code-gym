fun add(a: Int, b: Int): Int {
    return a + b
}

fun square(n: Int) = n * n // 식 하나면 줄여 쓴다

fun greet(name: String, prefix: String = "안녕") = "$prefix, $name"

fun sum(vararg nums: Int): Int = nums.sum()

fun minMax(nums: List<Int>): Pair<Int, Int> = nums.min() to nums.max()

fun main() {
    println("${add(2, 3)} ${square(4)} ${sum(1, 2, 3)}")
    println(greet("kim"))
    println(greet(prefix = "반가워", name = "lee")) // 이름으로 넘기면 순서가 달라도 된다
    val (low, high) = minMax(listOf(3, 1, 2))
    println("$low $high")
}
