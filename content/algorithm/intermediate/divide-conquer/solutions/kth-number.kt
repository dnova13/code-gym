import java.util.StringTokenizer

fun kthNumber(k: Int, a: IntArray): Int {
    // <solve> return -1
    var left = 0
    var right = a.lastIndex
    val target = ⟦k - 1⟧ // 0부터 세는 자리
    while (left < right) {
        val pivot = a[(left + right) / 2]
        var i = left
        var j = right
        while (i <= j) { // 기준보다 작은 것은 왼쪽, 큰 것은 오른쪽으로
            while (a[i] < pivot) i++
            while (⟦a[j] > pivot⟧) j--
            if (i <= j) {
                val tmp = a[i]
                a[i++] = a[j]
                a[j--] = tmp
            }
        }
        if (target <= j) ⟦right = j⟧ // 답이 있는 쪽만 남긴다
        else if (target >= i) ⟦left = i⟧
        else break // 기준과 같은 값들 사이
    }
    return a[target]
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val k = input.nextToken().toInt()
    val a = IntArray(n) { input.nextToken().toInt() }
    println(kthNumber(k, a))
}
