import sys


def pack(limit: int, items: list[list[int]]) -> int:
    # <solve> return -1
    best = [0] * (limit + 1)  # best[w]: 무게 w까지 담을 때의 가장 큰 가치
    for weight, value in items:
        for w in range(limit, ⟦weight - 1⟧, ⟦-1⟧):  # 큰 쪽부터 채워야 한 번만 담는다
            best[w] = max(⟦best[w]⟧, ⟦best[w - weight] + value⟧)
    return best[⟦limit⟧]
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
limit = int(next(data))
items = [[int(next(data)) for _ in range(2)] for _ in range(n)]
print(pack(limit, items))
