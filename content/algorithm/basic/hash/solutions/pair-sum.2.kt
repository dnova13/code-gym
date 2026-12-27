    // 먼저 전부 세어 두고 짝을 더한다. 짝마다 두 번 세므로 반으로 나눈다
    val counts = HashMap<Int, Int>()
    for (x in a) counts[x] = (counts[x] ?: 0) + 1
    var pairs = 0L
    for (x in a) {
        pairs += counts[target - x] ?: 0
        if (x * 2 == target) pairs-- // 자기 자신은 짝이 아니다
    }
    return pairs / 2
