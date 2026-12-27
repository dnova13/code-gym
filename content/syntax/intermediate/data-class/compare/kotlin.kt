data class User(val name: String, val age: Int, val tags: List<String> = emptyList())

fun main() {
    val a = User("kim", 20)
    println(a)                             // toString을 만들어 준다
    println(a == User("kim", 20))          // 내용으로 비교
    println(a.copy(age = 21))              // 하나만 바꾼 새 객체

    val (name, age) = a                    // 분해 (순서대로)
    println("$name $age")

    val seen = setOf(a, User("kim", 20))   // hashCode도 만들어 주므로 중복이 사라진다
    println(seen.size)
}
