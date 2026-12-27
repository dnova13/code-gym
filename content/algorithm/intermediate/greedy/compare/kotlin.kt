fun coins(amount: Int, unit: IntArray): List<Int> {
    var left = amount
    val picked = mutableListOf<Int>()
    for (u in unit) { // 큰 것부터
        while (left >= u) {
            picked += u
            left -= u
        }
    }
    return picked
}

fun main() {
    println(coins(780, intArrayOf(500, 100, 50, 10)).joinToString(" "))
}
