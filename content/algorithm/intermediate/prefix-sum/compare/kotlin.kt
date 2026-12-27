fun countSum(a: IntArray, k: Int): Int {
    val seen = hashMapOf(0 to 1) // 맨 앞의 0도 한 번 나온 것이다
    var sum = 0
    var count = 0
    for (x in a) {
        sum += x
        count += seen[sum - k] ?: 0 // sum - 앞의 합 = k
        seen.merge(sum, 1, Int::plus)
    }
    return count
}

fun main() {
    println(countSum(intArrayOf(1, 2, -1, 1, 2), 3))
}
