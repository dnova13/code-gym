import java.util.StringTokenizer

fun happyKids(want: IntArray, size: IntArray): Int {
    // <solve> return -1
    want.sort()
    ⟦size⟧.sort()
    var kid = 0
    for (cookie in size) { // 작은 과자부터
        if (⟦kid < want.size⟧ && ⟦cookie >= want[kid]⟧) ⟦kid++⟧ // 모자라면 이 과자는 버린다
    }
    return kid
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val m = input.nextToken().toInt()
    val want = IntArray(n) { input.nextToken().toInt() }
    val size = IntArray(m) { input.nextToken().toInt() }
    println(happyKids(want, size))
}
