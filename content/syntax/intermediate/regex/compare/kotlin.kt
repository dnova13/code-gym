fun main() {
    val text = "사과 3개, 배 12개"
    val number = Regex("""\d+""") // 따옴표 세 개면 \를 한 번만 적는다

    println(number.containsMatchIn(text))        // 일부라도 있나
    println(number.matches("12"))                // 전체가 맞나
    println(number.findAll(text).map { it.value }.toList())
    println(text.replace(number, "N"))

    val (name, count) = Regex("""(\S+) (\d+)개""").find(text)!!.destructured // 묶음 꺼내기
    println("$name=$count")
    println("a1b22c".split(number))
}
