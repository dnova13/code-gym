def combinations(n: int, k: int) -> list[str]:
    out = []
    picked = []

    def pick(start: int) -> None:
        if len(picked) == k:
            out.append("".join(map(str, picked)))
            return
        for x in range(start, n + 1):
            picked.append(x)  # 넣기
            pick(x + 1)  # 뒤에 있는 것만 후보로
            picked.pop()  # 되돌리기

    pick(1)  # itertools.combinations(range(1, n + 1), k)로도 된다
    return out


print(*combinations(4, 2))
