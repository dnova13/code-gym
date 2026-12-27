import java.util.StringTokenizer

fun minJumps(reach: IntArray): Int {
    // <solve> return -1
    var count = 0
    var end = 0 // 지금 횟수로 갈 수 있는 끝
    var far = 0 // 한 번 더 뛰면 갈 수 있는 끝
    for (i in 0 until ⟦reach.size - 1⟧) {
        far = maxOf(far, ⟦i + reach[i]⟧)
        if (i == ⟦end⟧) {
            if (⟦far == i⟧) return -1 // 더 나아가지 못한다
            count++
            end = ⟦far⟧
        }
    }
    return count
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val reach = IntArray(n) { input.nextToken().toInt() }
    println(minJumps(reach))
}
