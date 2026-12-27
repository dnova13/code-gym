import java.util.StringTokenizer

/** target 이상이 처음 나오는 위치 */
fun lowerBound(nums: IntArray, target: Int): Int {
    // <solve> return 0
    var lo = 0
    var hi = nums.size
    while (lo < hi) {
        val mid = lo + (hi - lo) / 2
        if (⟦nums[mid] < target⟧) lo = mid + 1 else hi = ⟦mid⟧
    }
    return lo
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val q = input.nextToken().toInt()
    val nums = IntArray(n) { input.nextToken().toInt() }
    val out = StringBuilder()
    repeat(q) {
        val x = input.nextToken().toInt()
        out.appendLine(lowerBound(nums, ⟦x + 1⟧) - lowerBound(nums, x))
    }
    print(out)
}
