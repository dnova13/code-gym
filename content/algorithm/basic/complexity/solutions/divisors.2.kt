    // 소인수분해: 지수마다 (지수 + 1)을 곱한다
    var left = x
    var count = 1
    var p = 2L
    while (p * p <= left) {
        var power = 0
        while (left % p == 0L) {
            left /= p
            power++
        }
        count *= power + 1
        p++
    }
    return if (left > 1) count * 2 else count
