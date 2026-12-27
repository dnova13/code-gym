import sys


def count_primes(n: int) -> int:
    # <solve> return -1
    prime = bytearray([1]) * (n + 1)  # 1이면 아직 소수 후보
    prime[:2] = b"\0" * len(prime[:2])  # 0과 1은 소수가 아니다
    p = 2
    while ⟦p * p <= n⟧:
        if ⟦prime[p]⟧:
            prime[p * p :: ⟦p⟧] = bytes(len(range(p * p, n + 1, p)))  # p의 배수를 한꺼번에 지운다
        p += 1
    return ⟦sum(prime)⟧
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
print(count_primes(n))
