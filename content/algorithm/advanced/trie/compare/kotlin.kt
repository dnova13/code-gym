class Node {
    val next = HashMap<Char, Node>()
    var end = false // 단어가 여기서 끝나나
}

fun hasWords(words: List<String>, asked: List<String>): List<Int> {
    val root = Node()
    for (word in words) { // 넣기: 없으면 만들며 내려간다
        word.fold(root) { node, c -> node.next.getOrPut(c) { Node() } }.end = true
    }
    return asked.map { word -> // 찾기: 만들지 않고 내려간다
        val node = word.fold(root as Node?) { node, c -> node?.next?.get(c) }
        if (node?.end == true) 1 else 0
    }
}

fun main() {
    println(hasWords(listOf("to", "tea", "ten"), listOf("tea", "te", "tent")).joinToString(" "))
}
