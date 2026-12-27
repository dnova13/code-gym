class Address(val city: String?)
class User(val name: String, val address: Address?)

fun find(id: Int): User? = when (id) {
    1 -> User("kim", Address("서울"))
    2 -> User("lee", null)
    else -> null
}

fun main() {
    for (id in 1..3) {
        val city = find(id)?.address?.city ?: "모름" // 중간에 없으면 바로 null
        println("$id $city")
    }

    val user = find(1)
    if (user != null) println(user.name) // 확인하면 그 안에서는 User로 취급

    find(3)?.let { println(it.name) } ?: println("없는 사용자")
}
