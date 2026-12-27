import java.util.StringTokenizer

class Node(val value: Int, var next: Node?)

fun reversed(a: IntArray): List<Int> {
    // <solve> return emptyList()
    var head: Node? = null
    for (x in a.reversed()) head = Node(x, head)

    var prev: Node? = ⟦null⟧
    var node = head
    while (node != null) {
        val next = ⟦node.next⟧
        node.next = ⟦prev⟧
        prev = ⟦node⟧
        node = next
    }

    return generateSequence(⟦prev⟧) { it.next }.map { it.value }.toList()
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val a = IntArray(n) { input.nextToken().toInt() }
    println(reversed(a).joinToString(" "))
}
