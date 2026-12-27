import java.util.StringTokenizer

fun unfold(s: String): String {
    // <solve> return ""
    var at = 0 // 모든 호출이 함께 쓰는 위치
    fun read(): String {
        val out = StringBuilder()
        var count = 0
        while (at < s.length && s[at] != ⟦']'⟧) {
            val c = s[at++]
            when {
                c.isDigit() -> count = ⟦count * 10⟧ + (c - '0')
                c == '[' -> {
                    out.append(⟦read()⟧.repeat(count))
                    at++ // 닫는 괄호를 건너뛴다
                    count = ⟦0⟧
                }
                else -> out.append(c)
            }
        }
        return out.toString()
    }
    return read()
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val s = input.nextToken()
    println(unfold(s))
}
