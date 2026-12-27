fun insertionSort(a: IntArray): IntArray {
    for (i in 1 until a.size) {
        val x = a[i] // 끼울 값
        var j = i - 1
        while (j >= 0 && a[j] > x) { // 큰 것들을 뒤로 민다
            a[j + 1] = a[j]
            j--
        }
        a[j + 1] = x
    }
    return a
}

fun main() {
    println(insertionSort(intArrayOf(5, 2, 8, 1)).joinToString(" "))
}
