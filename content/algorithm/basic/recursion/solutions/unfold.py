import sys


def unfold(s: str) -> str:
    # <solve> return ""
    at = 0  # 모든 호출이 함께 쓰는 위치

    def read() -> str:
        ⟦nonlocal⟧ at
        out = []
        count = 0
        while at < len(s) and s[at] != ⟦"]"⟧:
            c = s[at]
            at += 1
            if c.isdigit():
                count = ⟦count * 10⟧ + int(c)
            elif c == "[":
                out.append(⟦read()⟧ * count)
                at += 1  # 닫는 괄호를 건너뛴다
                count = 0
            else:
                out.append(c)
        return "".join(out)

    return read()
    # <end>


data = iter(sys.stdin.read().split())
s = next(data)
print(unfold(s))
