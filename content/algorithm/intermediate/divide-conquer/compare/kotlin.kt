fun mergeSort(a: IntArray): IntArray {
    if (a.size <= 1) return a
    val left = mergeSort(a.copyOfRange(0, a.size / 2)) // 나눠서 풀기
    val right = mergeSort(a.copyOfRange(a.size / 2, a.size))
    var i = 0
    var j = 0
    return IntArray(a.size) { // 합치기: 맨 앞끼리 비교해 작은 것부터
        if (j == right.size || (i < left.size && left[i] <= right[j])) left[i++] else right[j++]
    }
}

fun main() {
    println(mergeSort(intArrayOf(5, 2, 8, 1, 6)).joinToString(" "))
}
