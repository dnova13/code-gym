import java.util.StringTokenizer

fun countInversions(a: IntArray): Long {
    // <solve> return -1
    val temp = IntArray(a.size)
    fun sort(from: Int, to: Int): Long { // from 이상 to 미만을 정렬하고 뒤바뀐 짝을 센다
        if (to - from <= 1) return ⟦0⟧
        val mid = (from + to) / 2
        var count = sort(from, mid) + ⟦sort(mid, to)⟧
        var i = from
        var j = mid
        for (k in from until to) {
            if (j == to || (i < mid && ⟦a[i] <= a[j]⟧)) temp[k] = a[i++]
            else {
                temp[k] = a[j++]
                count += ⟦mid - i⟧ // 왼쪽에 남은 것이 모두 더 크다
            }
        }
        temp.copyInto(a, from, from, to)
        return count
    }
    return sort(0, a.size)
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val a = IntArray(n) { input.nextToken().toInt() }
    println(countInversions(a))
}
