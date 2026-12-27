fun main() {
    print("한 줄에 ")
    println("이어서")
    println("%5d|%05d|%.2f|%-5s|".format(42, 42, 3.14159, "kim"))

    // 입력이 끝나면 null이라서 ?: 로 기본값을 준다
    val line = readLine() ?: "(입력 없음)"
    println("읽은 줄: $line")

    // 나머지를 끝까지 읽기
    val rest = generateSequence(::readLine).toList()
    println(rest.size)
}
