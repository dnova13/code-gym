data class User(val name: String, val age: Int)

fun main() {
    val users = listOf(User("kim", 20), User("lee", 15), User("park", 32))

    println(users.map { it.name })
    println(users.filter { it.age >= 19 }.map { it.name })
    println(users.sumOf { it.age })
    println(users.maxBy { it.age }.name)
    println(users.sortedBy { it.age }.map { it.age })
    println(users.groupBy { if (it.age >= 19) "성인" else "미성년" }.mapValues { it.value.size })
    println(users.any { it.age > 30 })
    println(users.joinToString("/") { it.name })
}
