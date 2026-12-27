import java.util.PriorityQueue

data class Ticket(val priority: Int, val id: Int)

fun main() {
    // <solve>
    val waiting = PriorityQueue<Ticket>(⟦compareByDescending⟧<Ticket> { it.priority }.⟦thenBy⟧ { it.id })
    var lastId = 0
    val out = StringBuilder()
    repeat(readln().trim().toInt()) {
        val event = readln().trim().split(" ").map { it.toInt() }
        if (event[0] == 1) waiting.add(Ticket(event[1], ++lastId))
        else out.appendLine(waiting.poll()?.id ?: ⟦0⟧)
    }
    print(out)
    // <end>
}
