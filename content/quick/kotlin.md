```kotlin run
fun main() {
    // 타입 변환: 자동으로 안 바뀐다
    val n = "42".toInt()
    val safe = "abc".toIntOrNull() ?: 0   // 실패하면 0
    val d: Double = n.toDouble()
    val text = (n as Any) as? String      // 실패하면 null

    // 람다: 중괄호 안에 화살표, 인자가 하나면 it
    val add: (Int, Int) -> Int = { a, b -> a + b }
    val doubled = listOf(1, 2).map { it * 2 }

    println("$n $safe $d $text ${add(1, 2)} $doubled")
}
```

> 지금은 준비된 핵심 주제만 담았습니다. 주제가 늘어나면 이 요약도 함께 늘어납니다.
