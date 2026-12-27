## 변수·문자열·흐름

```kotlin run
fun grade(score: Int): String = when {        // when은 값을 돌려준다
    score >= 90 -> "A"
    score in 70..89 -> "B"
    else -> "C"
}

fun greet(name: String, times: Int = 1) = "안녕 $name! ".repeat(times).trim()  // 기본값

fun main() {
    val fixed = 1                             // 다시 넣을 수 없다. 기본으로 쓴다
    var count = 0                             // 바꿀 수 있다
    for (i in 1..3) count += i                // 3 포함
    for (i in 0 until 3) print("$i ")         // 3 제외
    println("$count ${grade(85)} ${greet(times = 2, name = "민수")}")
    println("a,b".split(",").joinToString("-") + " kotlin".trim().uppercase().substring(0, 3))
}
```

## 리스트·맵·클래스

```kotlin run
class Account(val owner: String, private var balance: Int = 0) {  // 생성자에서 바로 필드가 된다
    fun deposit(amount: Int) { balance += amount }
    override fun toString() = "$owner: $balance"
}

fun main() {
    val nums = mutableListOf(3, 1)            // listOf는 고칠 수 없다
    nums.add(2)
    val ages = mutableMapOf("kim" to 20)
    ages["lee"] = (ages["lee"] ?: 0) + 1      // 없으면 0에서 시작
    for ((name, age) in ages) print("$name=$age ")
    val account = Account("민수")               // new가 없다
    account.deposit(100)
    println("${nums.sorted()} $account")
}
```

## null과 에러

```kotlin run
fun main() {
    val name: String? = null                  // ?가 있어야 null을 담는다
    println(name?.length ?: 0)                // null이면 건너뛰고, 없으면 0
    val n = try { "abc".toInt() } catch (e: NumberFormatException) { -1 }  // try도 값이다
    println(n)
    println(runCatching { require(n > 0) { "양수만" } }.exceptionOrNull()?.message)
}
```

## 타입 변환과 익명 함수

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
