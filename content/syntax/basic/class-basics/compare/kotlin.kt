class Account(val owner: String, private var balance: Int = 0) {
    fun deposit(amount: Int) {
        require(amount > 0) { "금액은 0보다 커야 합니다" }
        balance += amount
    }

    override fun toString() = "$owner: $balance"

    companion object { // 객체 없이 부르는 함수
        fun guest() = Account("손님")
    }
}

fun main() {
    val a = Account("kim", 100)
    a.deposit(50)
    println(a)
    println(Account.guest())
}
