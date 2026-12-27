fun main() {
    val raw = "  apple,banana,kiwi  "
    val parts = raw.trim().split(",")
    println(parts.joinToString(" / "))

    val name = "kim"
    println("${name.uppercase()} ${name.length} ${name.take(2)}")
    println("%.2f".format(3.14159))

    println("an" in raw)             // 들어 있는지
    println("a-b-a".replace("a", "x"))
    println("abc".reversed())
}
