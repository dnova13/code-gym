import java.util.StringTokenizer

// <solve> fun countPrefixes(words: List<String>, asked: List<String>): List<Int> {
// <solve>     return emptyList()
// <solve> }
class Node {
    val next = HashMap<Char, Node>()
    var count = 0 // 여기를 지나간 단어의 수
}

fun countPrefixes(words: List<String>, asked: List<String>): List<Int> {
    val root = Node()
    for (word in words) {
        var node = root
        for (c in word) {
            node = node.next.⟦getOrPut⟧(c) { ⟦Node()⟧ }
            ⟦node.count++⟧
        }
    }
    return asked.map { prefix ->
        var node: Node? = root
        for (c in prefix) node = node⟦?.⟧next?.get(c)
        ⟦node?.count ?: 0⟧
    }
}
// <end>

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val q = input.nextToken().toInt()
    val words = List(n) { input.nextToken() }
    val asked = List(q) { input.nextToken() }
    println(countPrefixes(words, asked).joinToString("\n"))
}
