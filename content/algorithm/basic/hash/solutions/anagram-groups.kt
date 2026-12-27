import java.util.StringTokenizer

fun countGroups(words: List<String>): Int {
    // <solve> return -1
    val keys = ⟦HashSet⟧<String>()
    for (w in words) {
        keys.add(w.toCharArray().⟦sorted()⟧.joinToString(""))
    }
    return keys.⟦size⟧
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val words = List(n) { input.nextToken() }
    println(countGroups(words))
}
