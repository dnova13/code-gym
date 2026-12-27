import java.util.StringTokenizer

fun answerAll(a: IntArray, queries: Array<IntArray>): IntArray {
    // <solve> return intArrayOf()
    val n = a.size
    val tree = IntArray(n) + a // n번부터가 원래 값, i번은 2i와 2i+1 중 작은 값
    for (i in n - 1 downTo 1) tree[i] = minOf(tree[2 * i], tree[2 * i + 1])
    val answers = mutableListOf<Int>()
    for ((kind, x, y) in queries) {
        if (kind == 1) {
            var i = ⟦n + x - 1⟧
            tree[i] = y
            while (⟦i > 1⟧) { // 위로 올라가며 다시 고른다
                i /= 2
                tree[i] = ⟦minOf(tree[2 * i], tree[2 * i + 1])⟧
            }
            continue
        }
        var best = ⟦Int.MAX_VALUE⟧
        var l = n + x - 1
        var r = n + y
        while (l < r) { // l은 넣고 r은 뺀 구간
            if (⟦l % 2 == 1⟧) best = minOf(best, tree[l++])
            if (r % 2 == 1) best = minOf(best, tree[--r])
            l /= 2
            r /= 2
        }
        answers += best
    }
    return answers.toIntArray()
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val q = input.nextToken().toInt()
    val a = IntArray(n) { input.nextToken().toInt() }
    val queries = Array(q) { IntArray(3) { input.nextToken().toInt() } }
    println(answerAll(a, queries).joinToString(" "))
}
