import sys


def longest_streak(days: list[int]) -> int:
    # <solve> return -1
    exists = ⟦set(days)⟧
    best = 0
    for day in exists:
        if ⟦day - 1⟧ in exists:  # 시작하는 날에서만 센다
            continue
        end = day
        while ⟦end + 1⟧ in exists:
            end += 1
        best = max(best, end - day + 1)
    return best
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
days = [int(next(data)) for _ in range(n)]
print(longest_streak(days))
