    // 한 걸음에 갈 수 있는 칸끼리 묶어서 나아간다
    val seen = Array(h) { BooleanArray(w) }
    seen[0][0] = true
    var now = listOf(0 to 0)
    var steps = 0
    while (now.isNotEmpty()) {
        if (seen[h - 1][w - 1]) return steps
        val after = mutableListOf<Pair<Int, Int>>()
        for ((y, x) in now) {
            for ((ny, nx) in listOf(y to x + 1, y + 1 to x, y to x - 1, y - 1 to x)) {
                if (ny !in 0 until h || nx !in 0 until w || g[ny][nx] == 1 || seen[ny][nx]) continue
                seen[ny][nx] = true
                after += ny to nx
            }
        }
        now = after
        steps++
    }
    return -1
