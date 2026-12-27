class Node(val value: Int, val next: Node?)

fun middle(a: IntArray): Int {
    val head = a.foldRight(null as Node?) { x, next -> Node(x, next) } // 뒤에서부터 잇는다
    var slow = head
    var fast = head
    while (fast?.next != null) { // 토끼는 두 칸, 거북이는 한 칸
        slow = slow?.next
        fast = fast.next?.next
    }
    return slow!!.value
}

fun main() {
    println(middle(intArrayOf(1, 2, 3, 4, 5)))
}
