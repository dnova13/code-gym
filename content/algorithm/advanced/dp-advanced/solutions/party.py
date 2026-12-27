import sys


def best_party(boss: list[int], joy: list[int]) -> int:
    # <solve> return -1
    come, stay = joy[:], [0] * len(joy)  # 내가 올 때와 안 올 때, 내 아래의 가장 큰 합
    for i in range(len(boss) - 1, 0, -1):  # 부하가 늘 뒤에 있으니 부하부터 정해진다
        up = ⟦boss[i] - 1⟧
        come[up] += ⟦stay[i]⟧  # 상사가 오면 나는 못 온다
        stay[up] += ⟦max(come[i], stay[i])⟧  # 상사가 안 오면 나는 마음대로
    return max(come[0], stay[0])
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
boss = [int(next(data)) for _ in range(n)]
joy = [int(next(data)) for _ in range(n)]
print(best_party(boss, joy))
