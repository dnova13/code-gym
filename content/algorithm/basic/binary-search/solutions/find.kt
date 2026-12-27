import java.util.StringTokenizer

fun find(nums: IntArray, target: Int): Int {
    // <solve> return -1
    var lo = 0
    var hi = nums.size - 1
    while (⟦lo <= hi⟧) {
        val mid = lo + (hi - lo) / 2
        if (nums[mid] == target) return mid
        if (nums[mid] < target) lo = ⟦mid + 1⟧ else hi = ⟦mid - 1⟧
    }
    return -1
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val q = input.nextToken().toInt()
    val nums = IntArray(n) { input.nextToken().toInt() }
    val out = StringBuilder()
    repeat(q) { out.appendLine(find(nums, input.nextToken().toInt())) }
    print(out)
}
