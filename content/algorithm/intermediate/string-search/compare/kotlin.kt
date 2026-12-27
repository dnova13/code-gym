fun failTable(s: String): IntArray {
    val fail = IntArray(s.length)
    var k = 0 // 지금 앞부분과 같은 글자 수
    for (i in 1 until s.length) {
        while (k > 0 && s[i] != s[k]) k = fail[k - 1] // 어긋나면 처음이 아니라 여기부터 다시 맞춘다
        if (s[i] == s[k]) k++
        fail[i] = k // s[0..i]에서 앞과 뒤가 같은 가장 긴 길이
    }
    return fail
}

fun main() {
    val s = "abcabda"
    println(failTable(s).joinToString(" "))
}
