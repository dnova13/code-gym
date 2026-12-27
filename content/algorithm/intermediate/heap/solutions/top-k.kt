import java.util.PriorityQueue
import java.util.StringTokenizer

fun topK(nums: IntArray, k: Int): List<Int> {
    // <solve> return emptyList()
    val heap = PriorityQueue<Int>()
    for (n in nums) {
        heap.⟦add⟧(n)
        if (heap.size > ⟦k⟧) heap.⟦poll⟧()
    }
    return List(k) { heap.poll() }.reversed()
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val k = input.nextToken().toInt()
    println(topK(IntArray(n) { input.nextToken().toInt() }, k).joinToString(" "))
}
