fun lastPerson(n: Int, k: Int): Int {
    val line = ArrayDeque((1..n).toList()) // 둥글게 앉아 k번째마다 나간다
    while (line.size > 1) {
        repeat(k - 1) { line.addLast(line.removeFirst()) } // 맨 뒤로 보낸다
        line.removeFirst()
    }
    return line.first()
}

fun main() {
    println(lastPerson(7, 3))
}
