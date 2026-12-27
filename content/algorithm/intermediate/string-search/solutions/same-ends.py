import sys


def same_ends(s: str) -> list[int]:
    # <solve> return []
    fail, k = [0], 0  # fail[i]: s[0..i]에서 앞과 뒤가 같은 가장 긴 길이
    for c in s[1:]:
        while k > 0 and c != s[k]:
            k = ⟦fail[k - 1]⟧
        if c == s[k]:
            k += 1
        fail.append(k)
    sizes, size = [], ⟦len(s)⟧
    while ⟦size > 0⟧:
        sizes.append(size)
        size = ⟦fail[size - 1]⟧  # 가장 긴 것 안에서 다시 가장 긴 것
    return sizes
    # <end>


data = iter(sys.stdin.read().split())
s = next(data)
print(*same_ends(s))
