class SumTree(a: IntArray) {
    private val size = generateSequence(1) { it * 2 }.first { it >= a.size } // n 이상인 2의 거듭제곱
    private val tree = IntArray(2 * size)

    init {
        for ((i, x) in a.withIndex()) set(i, x)
    }

    operator fun set(at: Int, value: Int) { // tree[1] = 5처럼 쓴다
        var i = at + size
        tree[i] = value
        while (i > 1) {
            i /= 2
            tree[i] = tree[2 * i] + tree[2 * i + 1]
        }
    }

    fun sum(from: Int, to: Int): Int { // 양 끝을 포함
        var l = from + size
        var r = to + size + 1
        var total = 0
        while (l < r) {
            if (l % 2 == 1) total += tree[l++]
            if (r % 2 == 1) total += tree[--r]
            l /= 2
            r /= 2
        }
        return total
    }
}

fun sums(a: IntArray): List<Int> {
    val tree = SumTree(a)
    val before = tree.sum(1, 3)
    tree[1] = 5
    return listOf(before, tree.sum(1, 3), tree.sum(0, 1))
}

fun main() {
    println(sums(intArrayOf(3, 1, 4, 6)).joinToString(" "))
}
