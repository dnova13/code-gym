import sys


def groups_after(n: int, bridges: list[list[int]]) -> list[int]:
    # <solve> return []
    parent = list(range(n + 1))

    def find(x: int) -> int:  # 무리의 대표. 지나간 길을 줄여 둔다
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    groups, answer = ⟦n⟧, []  # 다리가 모두 끊긴 마지막 모습에서 시작한다
    for a, b in ⟦reversed⟧(bridges):
        answer.append(⟦groups⟧)  # 이 다리까지 끊긴 모습
        a, b = find(a), find(b)
        if ⟦a != b⟧:  # 시간을 거꾸로 돌리면 끊는 것이 잇는 것이 된다
            parent[a] = ⟦b⟧
            groups -= 1
    return answer⟦[::-1]⟧
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
m = int(next(data))
bridges = [[int(next(data)) for _ in range(2)] for _ in range(m)]
print(*groups_after(n, bridges))
