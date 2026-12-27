import java.util.StringTokenizer

fun sameEnds(s: String): List<Int> {
    // <solve> return emptyList()
    val fail = IntArray(s.length) // fail[i]: s[0..i]에서 앞과 뒤가 같은 가장 긴 길이
    var k = 0
    for (i in 1 until s.length) {
        while (k > 0 && s[i] != s[k]) k = ⟦fail[k - 1]⟧
        if (s[i] == s[k]) k++
        fail[i] = k
    }
    // 가장 긴 것 안에서 다시 가장 긴 것을 0이 될 때까지 찾는다
    return ⟦generateSequence⟧(s.length) { ⟦fail[it - 1]⟧ }.takeWhile { ⟦it > 0⟧ }.toList()
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val s = input.nextToken()
    println(sameEnds(s).joinToString(" "))
}
