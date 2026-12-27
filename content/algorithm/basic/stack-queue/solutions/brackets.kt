import java.util.StringTokenizer

fun isValid(s: String): Boolean {
    // <solve> return false
    val waiting = ArrayDeque<Char>() // 기다리는 닫는 괄호
    for (c in s) {
        when (c) {
            '(' -> waiting.addLast(⟦')'⟧)
            '[' -> waiting.addLast(']')
            '{' -> waiting.addLast('}')
            else -> if (waiting.⟦removeLastOrNull()⟧ != c) return false
        }
    }
    return waiting.⟦isEmpty()⟧
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val s = input.nextToken()
    println(if (isValid(s)) "yes" else "no")
}
