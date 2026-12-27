import sys


def min_coins(amount: int, unit: list[int]) -> int:
    # <solve> return -1
    best = [0] + [⟦amount + 1⟧] * amount  # 답이 될 수 없는 큰 수
    for x in range(1, amount + 1):
        for c in unit:
            if ⟦c <= x⟧:
                best[x] = min(best[x], ⟦best[x - c] + 1⟧)
    return best[amount] if best[amount] <= amount else ⟦-1⟧
    # <end>


data = iter(sys.stdin.read().split())
units = int(next(data))
amount = int(next(data))
unit = [int(next(data)) for _ in range(units)]
print(min_coins(amount, unit))
