import sys


def connect_towers(spots: list[list[int]]) -> int:
    # <solve> return -1
    cost = {i: float("inf") for i in range(len(spots))}  # 아직 안 이은 탑 → 덩어리에서 가장 싼 선 하나
    cost[0] = ⟦0⟧
    total = 0
    while cost:
        at = min(cost, key=⟦cost.get⟧)
        total += cost.⟦pop(at)⟧
        x, y = spots[at]
        for i, old in cost.items():
            line = abs(x - spots[i][0]) + abs(y - spots[i][1])
            if ⟦line < old⟧:  # 합이 아니라 선 하나
                cost[i] = line
    return total
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
spots = [[int(next(data)) for _ in range(2)] for _ in range(n)]
print(connect_towers(spots))
