import sys


def count_divisors(x: int) -> int:
    # <solve> return -1
    count = 0
    d = 1
    while ⟦d * d < x⟧:
        if x % d == 0:
            count += ⟦2⟧
        d += 1
    return count + ⟦(d * d == x)⟧  # 참은 1로 더해진다
    # <end>


data = iter(sys.stdin.read().split())
x = int(next(data))
print(count_divisors(x))
