class NotEnoughException(val short: Int) : Exception("잔액이 $short 부족합니다")

fun withdraw(balance: Int, amount: Int): Int {
    require(amount > 0) { "금액은 0보다 커야 합니다" } // 어기면 IllegalArgumentException
    if (amount > balance) throw NotEnoughException(amount - balance)
    return balance - amount
}

fun main() {
    for (amount in listOf(30, 200, -1)) {
        try {
            println(withdraw(100, amount))
        } catch (e: NotEnoughException) { // 좁은 것부터
            println("${e.message} (${e.short})")
        } catch (e: IllegalArgumentException) {
            println("잘못된 값: ${e.message}")
        } finally {
            println("-")
        }
    }
    val n = try { "abc".toInt() } catch (e: NumberFormatException) { 0 } // 값을 만드는 식
    println(n)
}
