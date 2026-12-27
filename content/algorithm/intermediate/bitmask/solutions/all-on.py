import sys


def fewest_switches(n: int, switches: list[str]) -> int:
    # <solve> return -1
    light = [int(s, ⟦2⟧) for s in switches]  # 2진수로 읽는다
    full = ⟦(1 << n) - 1⟧  # n개가 모두 켜진 모습
    best = -1
    for pick in range(⟦1 << len(light)⟧):  # 누를 스위치를 고르는 모든 방법
        on = 0
        for i, bits in enumerate(light):
            if ⟦pick >> i & 1⟧:
                on ⟦^=⟧ bits  # 켜진 것은 꺼지고 꺼진 것은 켜진다
        count = pick.bit_count()
        if on == full and (best < 0 or count < best):
            best = count
    return best
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
m = int(next(data))
switches = [next(data) for _ in range(m)]
print(fewest_switches(n, switches))
