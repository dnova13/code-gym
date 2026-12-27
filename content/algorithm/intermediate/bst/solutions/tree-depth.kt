import java.util.StringTokenizer

fun treeDepth(a: IntArray): Int {
    // <solve> return -1
    val child = Array(a.size) { IntArray(2) } // child[i]: i번째 값의 왼쪽과 오른쪽. 0은 없음
    var deepest = 1
    for (i in 1 until a.size) {
        var at = 0 // 맨 위는 늘 처음 넣은 값
        var depth = 2
        while (true) {
            val side = if (⟦a[i] < a[at]⟧) 0 else 1 // 0은 왼쪽, 1은 오른쪽
            if (child[at][side] == ⟦0⟧) {
                child[at][side] = ⟦i⟧ // 빈자리를 만났다
                break
            }
            at = ⟦child[at][side]⟧
            depth++
        }
        deepest = maxOf(deepest, depth)
    }
    return deepest
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val a = IntArray(n) { input.nextToken().toInt() }
    println(treeDepth(a))
}
