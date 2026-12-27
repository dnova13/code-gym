fun main() {
    for (i in 0 until 3) print("$i ")   // 0 1 2
    for (i in 3 downTo 1) print("$i ")  // 3 2 1
    for (i in 0..10 step 5) print("$i ") // 0 5 10
    println()

    val names = listOf("kim", "lee")
    for ((i, name) in names.withIndex()) println("$i $name")

    var n = 10
    while (n > 1) n /= 2
    println(n)

    outer@ for (a in 1..9) {
        for (b in 1..9) {
            if (a * b == 42) {
                println("$a x $b")
                break@outer          // 바깥 반복까지 끝낸다
            }
        }
    }
}
