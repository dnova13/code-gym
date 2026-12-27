    // BFS로 땅을 하나씩 넓혀 간다
    var count = 0
    for (sy in 0 until h) {
        for (sx in 0 until w) {
            if (g[sy][sx] == 0) continue
            count++
            g[sy][sx] = 0
            val queue = ArrayDeque(listOf(sy to sx))
            while (queue.isNotEmpty()) {
                val (y, x) = queue.removeFirst()
                for ((ny, nx) in listOf(y to x + 1, y + 1 to x, y to x - 1, y - 1 to x)) {
                    if (ny !in 0 until h || nx !in 0 until w || g[ny][nx] == 0) continue
                    g[ny][nx] = 0
                    queue.addLast(ny to nx)
                }
            }
        }
    }
    return count
