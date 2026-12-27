import sys


def common_length(a: str, b: str) -> int:
    # <solve> return -1
    before = [0] * (len(b) + 1)  # 바로 앞 줄만 있으면 된다
    for x in a:
        now = [0]
        for j, y in enumerate(b, 1):
            if ⟦x == y⟧:
                now.append(⟦before[j - 1] + 1⟧)
            else:
                now.append(max(⟦before[j]⟧, now[j - 1]))
        before = ⟦now⟧
    return before[-1]
    # <end>


data = iter(sys.stdin.read().split())
a = next(data)
b = next(data)
print(common_length(a, b))
