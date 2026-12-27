const val MAX_RETRY = 3 // 컴파일할 때 정해지는 상수

fun main() {
    val name = "kim"       // 다시 대입할 수 없다
    var count = 0          // 다시 대입할 수 있다
    count += 1

    val price: Double = 9.5 // 타입을 직접 적기
    val names = mutableListOf("a")
    names.add("b")          // val이어도 내용은 바꿀 수 있다

    println("$name $count $price $names $MAX_RETRY")
}
