import java.util.PriorityQueue

fun main() {
    val heap = PriorityQueue(listOf(5, 1, 3))
    heap.add(2)
    println(heap.peek())                      // 보기만
    println(List(heap.size) { heap.poll() })  // 작은 것부터 꺼내기

    val maxHeap = PriorityQueue<Int>(compareByDescending { it })
    maxHeap.addAll(listOf(5, 1, 3))
    println(maxHeap.poll())
}
