import sys


def min_jumps(reach: list[int]) -> int:
    # <solve> return -1
    count = end = far = 0  # end: 지금 횟수로 갈 수 있는 끝, far: 한 번 더 뛰면 갈 수 있는 끝
    for i in range(⟦len(reach) - 1⟧):
        far = max(far, ⟦i + reach[i]⟧)
        if i == ⟦end⟧:
            if ⟦far == i⟧:  # 더 나아가지 못한다
                return -1
            count += 1
            end = ⟦far⟧
    return count
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
reach = [int(next(data)) for _ in range(n)]
print(min_jumps(reach))
