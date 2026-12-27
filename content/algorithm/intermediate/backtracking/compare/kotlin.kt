fun combinations(n: Int, k: Int): List<String> {
    val out = mutableListOf<String>()
    val picked = mutableListOf<Int>()
    fun pick(start: Int) {
        if (picked.size == k) {
            out += picked.joinToString("") // 글자로 만들며 복사된다
            return
        }
        for (x in start..n) {
            picked += x // 넣기
            pick(x + 1) // 뒤에 있는 것만 후보로
            picked.removeLast() // 되돌리기
        }
    }
    pick(1)
    return out
}

fun main() {
    println(combinations(4, 2).joinToString(" "))
}
