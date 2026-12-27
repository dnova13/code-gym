import java.util.StringTokenizer

fun liveSales(a: IntArray, events: Array<IntArray>): List<Int> {
    // <solve> return emptyList()
    var size = 1
    while (size < a.size) size *= 2
    val tree = IntArray(2 * size)
    for (i in a.indices) tree[⟦size + i⟧] = a[i]
    for (i in size - 1 downTo 1) tree[i] = ⟦tree[2 * i] + tree[2 * i + 1]⟧
    val out = mutableListOf<Int>()
    for ((kind, x, y) in events) {
        if (kind == 1) {
            var i = size + x
            tree[i] = y
            while (i > 1) { // 위로 올라가며 고친다
                i = ⟦i / 2⟧
                tree[i] = tree[2 * i] + tree[2 * i + 1]
            }
        } else {
            var l = size + x
            var r = ⟦size + y + 1⟧
            var sum = 0
            while (l < r) {
                if (⟦l % 2 == 1⟧) sum += tree[l++]
                if (r % 2 == 1) sum += tree[⟦--r⟧]
                l /= 2
                r /= 2
            }
            out += sum
        }
    }
    return out
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val q = input.nextToken().toInt()
    val a = IntArray(n) { input.nextToken().toInt() }
    val events = Array(q) { IntArray(3) { input.nextToken().toInt() } }
    println(liveSales(a, events).joinToString("\n"))
}
