import java.util.StringTokenizer

fun snackSets(target: Int, prices: IntArray): List<String> {
    // <solve> return emptyList()
    val out = mutableListOf<String>()
    val picked = mutableListOf<Int>()
    fun pick(start: Int, left: Int) {
        if (left == 0) {
            out += picked.joinToString("+")
            return
        }
        for (i in start until prices.size) {
            if (⟦prices[i] > left⟧) break // 뒤는 더 비싸다
            picked += prices[i]
            pick(⟦i⟧, ⟦left - prices[i]⟧)
            ⟦picked.removeLast()⟧
        }
    }
    pick(0, target)
    return out
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val target = input.nextToken().toInt()
    val prices = IntArray(n) { input.nextToken().toInt() }
    println(snackSets(target, prices).joinToString("\n"))
}
