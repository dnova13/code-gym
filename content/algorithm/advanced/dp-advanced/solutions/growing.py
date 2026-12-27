import bisect
import sys


def longest_growth(a: list[int]) -> int:
    # <solve> return -1
    tail = []  # tail[k]: 길이 k+1로 고른 것들의 끝값 중 가장 작은 값
    for x in a:
        at = bisect.⟦bisect_left⟧(tail, x)  # x 이상인 첫 자리
        if at == ⟦len(tail)⟧:
            tail.append(x)  # 하나 더 길어졌다
        else:
            ⟦tail[at] = x⟧  # 끝값을 더 작게 바꾼다
    return len(tail)
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
a = [int(next(data)) for _ in range(n)]
print(longest_growth(a))
