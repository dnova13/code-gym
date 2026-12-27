import sys


# <solve> def count_inversions(a: list[int]) -> int:
# <solve>     return -1
def sort(a: list[int]) -> tuple[list[int], int]:  # 정렬한 목록과 뒤바뀐 짝의 수
    if len(a) <= 1:
        return a, ⟦0⟧
    mid = len(a) // 2
    left, x = sort(a[:mid])
    right, y = ⟦sort(a[mid:])⟧
    out = []
    count = x + y
    i = 0
    for v in right:
        while i < len(left) and ⟦left[i] <= v⟧:
            out.append(left[i])
            i += 1
        out.append(v)
        count += ⟦len(left) - i⟧  # 왼쪽에 남은 것이 모두 더 크다
    return out + left[i:], count


def count_inversions(a: list[int]) -> int:
    return sort(a)[1]
# <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
a = [int(next(data)) for _ in range(n)]
print(count_inversions(a))
