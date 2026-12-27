import sys


def unit_length(s: str) -> int:
    # <solve> return -1
    n, k = len(s), 0
    fail = [0] * n  # fail[i]: s[0..i]에서 앞과 뒤가 같은 가장 긴 길이
    for i in range(1, n):
        while k > 0 and ⟦s[i] != s[k]⟧:
            k = ⟦fail[k - 1]⟧
        if s[i] == s[k]:
            k += 1
        fail[i] = ⟦k⟧
    unit = ⟦n - k⟧  # 이만큼 밀면 자기 자신과 겹친다
    return unit if ⟦n % unit⟧ == 0 else n  # 딱 나누어떨어져야 되풀이다
    # <end>


data = iter(sys.stdin.read().split())
s = next(data)
print(unit_length(s))
