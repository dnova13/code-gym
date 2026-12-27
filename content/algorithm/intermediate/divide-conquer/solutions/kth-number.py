import sys


def kth_number(k: int, a: list[int]) -> int:
    # <solve> return -1
    while True:
        pivot = a[len(a) // 2]
        small = [x for x in a if ⟦x < pivot⟧]
        same = a.count(pivot)
        if k <= ⟦len(small)⟧:
            a = small  # 답이 있는 쪽만 남긴다
        elif k <= len(small) + ⟦same⟧:
            return pivot
        else:
            k -= ⟦len(small) + same⟧  # 버린 만큼 차례가 당겨진다
            a = [x for x in a if x > pivot]
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
k = int(next(data))
a = [int(next(data)) for _ in range(n)]
print(kth_number(k, a))
