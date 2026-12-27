fun firstRepeat(a: IntArray): Int {
    val seen = HashSet<Int>()
    for (x in a) {
        if (!seen.add(x)) return x // 이미 있으면 add가 거짓을 준다
    }
    return -1
}

fun main() {
    println(firstRepeat(intArrayOf(3, 8, 5, 8, 3)))
    println(firstRepeat(intArrayOf(1, 2, 3)))
}
