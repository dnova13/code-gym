import sys


def team_sizes(boss: list[int]) -> list[int]:
    # <solve> return []
    size = [0] * len(boss)
    for i in ⟦reversed⟧(range(⟦1⟧, len(boss))):  # 부하가 늘 뒤에 있으니 뒤에서부터 보면 부하가 먼저 끝난다
        size[⟦boss[i] - 1⟧] += ⟦size[i] + 1⟧  # 내 부하들과 나
    return size
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
boss = [int(next(data)) for _ in range(n)]
print(*team_sizes(boss))
