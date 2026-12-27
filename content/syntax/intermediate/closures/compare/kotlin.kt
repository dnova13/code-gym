fun discount(percent: Int): (Int) -> Int = { price -> price * (100 - percent) / 100 }

fun counter(): () -> Int {
    var count = 0
    return { ++count } // 바깥 변수를 바꿀 수 있다
}

fun main() {
    val sale = discount(10)
    println("${sale(1000)} ${sale(500)}")

    val a = counter()
    val b = counter() // 서로 다른 count
    a(); a()
    println("${a()} ${b()}")

    var sum = 0
    listOf(1, 2, 3).forEach {
        if (it == 2) return@forEach // 이번 것만 건너뛴다
        sum += it
    }
    println(sum)
}
