import sys


def happy_kids(want: list[int], size: list[int]) -> int:
    # <solve> return -1
    want.sort()
    kid = 0
    for cookie in ⟦sorted(size)⟧:  # 작은 과자부터
        if ⟦kid < len(want)⟧ and ⟦cookie >= want[kid]⟧:
            ⟦kid += 1⟧  # 가장 적게 바라는 아이에게 준다
    return kid
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
m = int(next(data))
want = [int(next(data)) for _ in range(n)]
size = [int(next(data)) for _ in range(m)]
print(happy_kids(want, size))
