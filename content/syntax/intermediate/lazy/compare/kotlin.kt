val config by lazy { // 처음 쓸 때 한 번만 계산한다
    println("설정 읽기")
    "운영"
}

val fibonacci = sequence { // 끝이 없는 수열
    var a = 0
    var b = 1
    while (true) {
        yield(a) // 여기서 멈추고 값을 내준다
        val next = a + b
        a = b
        b = next
    }
}

fun main() {
    println("시작")
    println("$config $config")
    println(fibonacci.take(8).toList())
    println(fibonacci.first { it > 50 })

    val r = (1..1_000_000).asSequence() // 새 리스트를 만들지 않는다
        .map { it * 2 }
        .filter { it % 3 == 0 }
        .take(2)
        .toList()
    println(r)
}
