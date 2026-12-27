import sys


def compress(s: str) -> str:
    # <solve> return ""
    out = []
    i = 0
    while i < len(s):
        j = i
        while ⟦j < len(s) and s[j] == s[i]⟧:
            j += 1
        out.append(s[i])
        if ⟦j - i⟧ > 1:
            out.append(str(j - i))
        ⟦i = j⟧
    return "".join(out)
    # <end>


data = iter(sys.stdin.read().split())
s = next(data)
print(compress(s))
