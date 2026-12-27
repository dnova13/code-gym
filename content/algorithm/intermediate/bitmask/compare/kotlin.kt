fun subsetSum(a: IntArray, target: Int): Int {
    var count = 0
    for (mask in 0 until (1 shl a.size)) { // 모든 부분집합
        val sum = a.indices.filter { mask shr it and 1 == 1 }.sumOf { a[it] }
        if (sum == target) count++
    }
    return count
}

fun main() {
    println(subsetSum(intArrayOf(3, 1, 4, 2), 5))
}
