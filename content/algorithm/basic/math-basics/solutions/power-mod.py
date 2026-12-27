import sys


def power_mod(a: int, b: int, m: int) -> int:
    # <solve> return -1
    result, base = ⟦1 % m⟧, a % m
    while b > 0:
        if ⟦b % 2 == 1⟧:
            result = result * base % m  # 홀수면 하나를 꺼내 곱한다
        base = ⟦base * base % m⟧  # 밑을 제곱하면 지수가 반이 된다
        ⟦b //= 2⟧
    return result  # pow(a, b, m) 한 번이면 같은 답이다
    # <end>


data = iter(sys.stdin.read().split())
a = int(next(data))
b = int(next(data))
m = int(next(data))
print(power_mod(a, b, m))
