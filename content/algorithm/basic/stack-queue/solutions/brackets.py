import sys


def is_valid(s: str) -> bool:
    # <solve> return False
    close = {"(": ")", "[": "]", "{": "}"}
    waiting = []  # 기다리는 닫는 괄호
    for c in s:
        if c in close:
            waiting.⟦append⟧(close[c])
        elif not waiting or waiting.⟦pop()⟧ != c:
            return False
    return ⟦not waiting⟧
    # <end>


data = iter(sys.stdin.read().split())
s = next(data)
print("yes" if is_valid(s) else "no")
