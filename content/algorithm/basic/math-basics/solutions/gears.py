import math
import sys


def meet_again(a: int, b: int) -> int:
    # <solve> return -1
    return a // math.⟦gcd⟧(a, b) ⟦* b⟧  # math.lcm(a, b)도 있다
    # <end>


data = iter(sys.stdin.read().split())
a = int(next(data))
b = int(next(data))
print(meet_again(a, b))
