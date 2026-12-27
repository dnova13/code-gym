class Account(owner: String) {
    val owner = owner            // 안 적으면 public
    var balance = 0
        private set              // 읽기는 공개, 쓰기는 안에서만

    private val log = mutableListOf<String>()
    val history: List<String> get() = log.toList() // 복사해서 보여준다

    fun deposit(amount: Int) {
        balance += amount
        record("입금 $amount")
    }

    private fun record(text: String) { log += text }
}

fun main() {
    val a = Account("kim")
    a.deposit(100)
    // a.balance = 0   // 컴파일 에러
    println("${a.owner} ${a.balance} ${a.history}")
}
