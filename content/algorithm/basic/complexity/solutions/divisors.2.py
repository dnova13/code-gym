    # 소인수분해: 지수마다 (지수 + 1)을 곱한다
    count = 1
    p = 2
    while p * p <= x:
        power = 0
        while x % p == 0:
            x //= p
            power += 1
        count *= power + 1
        p += 1
    return count * 2 if x > 1 else count
