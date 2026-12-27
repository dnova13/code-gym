import sys


def best_trade(prices: list[int]) -> int:
    # <solve> return -1
    cheapest, best = prices[0], ⟦0⟧
    for price in prices:
        cheapest = ⟦min(cheapest, price)⟧
        best = max(best, ⟦price - cheapest⟧)
    return best
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
prices = [int(next(data)) for _ in range(n)]
print(best_trade(prices))
