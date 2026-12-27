fun main() {
    val n = "42".toInt()            // 문자열 → 정수
    val safe = "abc".toIntOrNull()  // 실패하면 null
    val d: Double = n.toDouble()    // 정수 → 실수 (자동 변환 없음)
    val s = n.toString()            // 정수 → 문자열

    val any: Any = "hello"
    val text = any as? String       // 안전한 캐스팅, 실패하면 null
    if (any is String) println(any.length)  // 검사하면 자동으로 String 취급

    println("$n $safe $d $s $text")
}
