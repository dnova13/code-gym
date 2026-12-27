import java.util.StringTokenizer

fun longestGrowth(a: IntArray): Int {
    // <solve> return -1
    val tail = mutableListOf<Int>() // tail[k]: 길이 k+1로 고른 것들의 끝값 중 가장 작은 값
    for (x in a) {
        var at = tail.⟦binarySearch⟧(x)
        if (at < 0) at = ⟦-at - 1⟧ // 없으면 들어갈 자리를 거꾸로 적어 돌려준다
        if (at == ⟦tail.size⟧) tail += x // 하나 더 길어졌다
        else ⟦tail[at] = x⟧ // 끝값을 더 작게 바꾼다
    }
    return tail.size
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val a = IntArray(n) { input.nextToken().toInt() }
    println(longestGrowth(a))
}
