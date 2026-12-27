import java.util.StringTokenizer

// <solve> fun typingCost(words: List<String>): Int {
// <solve>     return -1
// <solve> }
class Node {
    val next = HashMap<Char, Node>()
    var passed = 0 // 이 노드를 지나간 단어 수
}

fun typingCost(words: List<String>): Int {
    val root = Node()
    for (word in words) {
        var node = root
        for (c in word) {
            node = node.next.⟦getOrPut⟧(c) { Node() }
            ⟦node.passed++⟧
        }
    }
    var total = 0
    for (word in words) {
        var node = root
        for (c in word) {
            node = node.next.⟦getValue(c)⟧
            ⟦total++⟧
            if (⟦node.passed == 1⟧) break // 여기서부터는 나 혼자다
        }
    }
    return total
}
// <end>

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val words = List(n) { input.nextToken() }
    println(typingCost(words))
}
