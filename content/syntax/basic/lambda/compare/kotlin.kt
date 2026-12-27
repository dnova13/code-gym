fun main() {
    val add: (Int, Int) -> Int = { a, b -> a + b }
    println(add(2, 3))

    val nums = listOf(3, 1, 2)
    println(nums.map { it * 2 })               // 인자가 하나면 it
    println(nums.sortedByDescending { it })    // 마지막 인자가 람다면 괄호 밖으로

    var count = 0
    nums.forEach { count += it }               // 바깥 변수도 바꿀 수 있다
    println(count)
}
