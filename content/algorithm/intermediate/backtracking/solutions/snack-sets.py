import sys


def snack_sets(target: int, prices: list[int]) -> list[str]:
    # <solve> return []
    out = []
    picked = []

    def pick(start: int, left: int) -> None:
        if left == 0:
            out.append("+".join(map(str, picked)))
            return
        for i in range(start, len(prices)):
            if ⟦prices[i] > left⟧:  # 뒤는 더 비싸다
                break
            picked.append(prices[i])
            pick(⟦i⟧, ⟦left - prices[i]⟧)
            ⟦picked.pop()⟧

    pick(0, target)
    return out
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
target = int(next(data))
prices = [int(next(data)) for _ in range(n)]
print(*snack_sets(target, prices), sep="\n")
