import sys


def sort_scores(a: list[int]) -> list[int]:
    # <solve> return []
    count = [0] * ⟦101⟧  # count[점수]: 그 점수가 몇 번 나왔나
    for x in a:
        ⟦count[x] += 1⟧
    result = []
    for score, times in enumerate(count):
        result += ⟦[score] * times⟧
    return result
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
a = [int(next(data)) for _ in range(n)]
print(*sort_scores(a))
