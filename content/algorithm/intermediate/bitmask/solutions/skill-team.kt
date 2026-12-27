import java.util.StringTokenizer

fun smallestTeam(s: Int, people: IntArray): Int {
    // <solve> return -1
    val all = ⟦(1 shl s) - 1⟧
    var best = -1
    for (team in 0 until ⟦(1 shl people.size)⟧) {
        var skills = 0
        for (i in people.indices) {
            if (⟦team shr i and 1⟧ == 1) skills = ⟦skills or people[i]⟧
        }
        val size = team.⟦countOneBits()⟧
        if (skills == all && (best == -1 || size < best)) best = size
    }
    return best
    // <end>
}

fun main() {
    val input = StringTokenizer(System.`in`.bufferedReader().readText())
    val n = input.nextToken().toInt()
    val s = input.nextToken().toInt()
    val people = IntArray(n) { input.nextToken().toInt() }
    println(smallestTeam(s, people))
}
