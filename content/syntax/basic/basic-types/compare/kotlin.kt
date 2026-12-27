fun main() {
    val i: Int = 2_000_000_000        // 약 ±21억
    val big: Long = 9_000_000_000L    // 64비트
    val d: Double = 0.1 + 0.2
    val ok: Boolean = i > 0
    val ch: Char = 'A'
    val s: String = "안녕"

    println("$i $big $ok $ch $s ${s.length}")
    println(d == 0.3)                 // 실수는 오차가 있다: false
    println(Int.MAX_VALUE)
}
