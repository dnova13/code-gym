def prime_factors(n: int) -> list[int]:
    factors = []
    p = 2
    while p * p <= n:  # √n까지만 본다
        while n % p == 0:  # 나누어떨어지는 동안 계속 나눈다
            factors.append(p)
            n //= p  # /를 쓰면 소수점이 생긴다
        p += 1
    if n > 1:
        factors.append(n)  # 남은 수도 소수다
    return factors


n = 360
print(*prime_factors(n))
