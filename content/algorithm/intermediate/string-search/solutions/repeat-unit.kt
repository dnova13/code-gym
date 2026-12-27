import java.util.StringTokenizer

fun unitLength(s: String): Int {
    // <solve> return -1
    val fail = IntArray(s.length) // fail[i]: s[0..i]에서 앞과 뒤가 같은 가장 긴 길이
    var k = 0
    for (i in 1 until s.length) {
        while (k > 0 && ⟦s[i] != s[k]⟧) k = ⟦fail[k - 1]⟧
        if (s[i] == s[k]) k++
        fail[i] = ⟦k⟧
    }
    val unit = ⟦s.length - k⟧ // 이만큼 밀면 자기 자신과 겹친다
    return if (⟦s.length % unit⟧ == 0) unit else s.length // 딱 나누어떨어져야 되풀이다
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val s = input.nextToken()
    println(unitLength(s))
}
