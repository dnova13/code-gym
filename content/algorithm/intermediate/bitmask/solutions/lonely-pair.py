import sys


def lonely_pair(a: list[int]) -> list[int]:
    # <solve> return []
    mixed = 0
    for x in a:
        mixed ⟦^=⟧ x  # 두 번호의 XOR만 남는다
    bit = ⟦mixed & -mixed⟧  # 두 번호가 다른 비트 하나
    first = 0
    for x in a:
        if ⟦x & bit⟧:
            first ^= x
    return sorted([first, ⟦mixed ^ first⟧])
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
a = [int(next(data)) for _ in range(n)]
print(*lonely_pair(a))
