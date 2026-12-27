import java.util.PriorityQueue

fun mergeCost(sizes: List<Long>): Long {
    // <solve> return -1
    val heap = PriorityQueue(sizes)
    var cost = 0L
    while (heap.size > ⟦1⟧) {
        val sum = heap.poll() + heap.poll()
        cost += sum
        ⟦heap.add(sum)⟧
    }
    return cost
    // <end>
}

fun main() {
    readln()
    println(mergeCost(readln().trim().split(" ").map { it.toLong() }))
}
