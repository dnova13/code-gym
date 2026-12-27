import java.util.StringTokenizer

fun compress(s: String): String {
    // <solve> return ""
    val out = StringBuilder()
    var i = 0
    while (i < s.length) {
        var j = i
        while (⟦j < s.length && s[j] == s[i]⟧) j++
        out.append(s[i])
        if (⟦j - i⟧ > 1) out.append(j - i)
        ⟦i = j⟧
    }
    return out.toString()
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val s = input.nextToken()
    println(compress(s))
}
