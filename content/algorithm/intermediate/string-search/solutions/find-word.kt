import java.util.StringTokenizer

/** fail[i]: s[0..i]에서 앞과 뒤가 같은 가장 긴 길이 */
fun failTable(s: String): IntArray {
    val fail = IntArray(s.length)
    var k = 0
    for (i in 1 until s.length) {
        while (k > 0 && s[i] != s[k]) k = fail[k - 1]
        if (s[i] == s[k]) k++
        fail[i] = k
    }
    return fail
}

fun countWord(text: String, word: String): Int {
    // <solve> return -1
    val fail = failTable(word)
    var k = 0 // 지금까지 맞은 글자 수
    var count = 0
    for (c in text) {
        while (k > 0 && ⟦c != word[k]⟧) k = ⟦fail[k - 1]⟧ // text는 되돌아가지 않고 word만 당긴다
        if (c == word[k]) k++
        if (⟦k == word.length⟧) {
            count++
            k = ⟦fail[k - 1]⟧ // 겹쳐서 나오는 것도 찾으려고 이어 간다
        }
    }
    return count
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val text = input.nextToken()
    val word = input.nextToken()
    println(countWord(text, word))
}
