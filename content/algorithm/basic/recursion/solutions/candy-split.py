import sys


def count_splits(n: int, k: int) -> int:
    # <solve> return -1
    if n == 0:
        return ⟦1⟧  # 딱 맞게 나눴다
    if ⟦n < 0 or k == 0⟧:
        return 0  # 넘쳤거나 쓸 수 있는 크기가 없다
    # k개짜리를 하나 만드는 경우 + 이제 안 만드는 경우
    return ⟦count_splits(n - k, k)⟧ + ⟦count_splits(n, k - 1)⟧
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
k = int(next(data))
print(count_splits(n, k))
