fun maxWindow(a: IntArray, k: Int): Int {
    var sum = a.take(k).sum()
    var best = sum
    for (r in k until a.size) {
        sum += a[r] - a[r - k] // 새 값을 넣고 맨 왼쪽을 뺀다
        best = maxOf(best, sum)
    }
    return best
}

fun main() {
    println(maxWindow(intArrayOf(1, 5, 2, 7, 3), 2))
}
