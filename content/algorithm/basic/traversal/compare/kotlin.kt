fun isPalindrome(s: String): Boolean {
    var l = 0
    var r = s.lastIndex
    while (l < r) { // 양쪽 끝에서 가운데로
        if (s[l++] != s[r--]) return false
    }
    return true
}

fun main() {
    println(if (isPalindrome("racecar")) "yes" else "no")
    println(if (isPalindrome("abca")) "yes" else "no")
}
