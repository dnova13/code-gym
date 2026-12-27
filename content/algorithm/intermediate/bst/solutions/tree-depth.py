import sys


def tree_depth(a: list[int]) -> int:
    # <solve> return -1
    child = [[0, 0] for _ in a]  # child[i]: i번째 값의 왼쪽과 오른쪽. 0은 없음
    deepest = 1
    for i in range(1, len(a)):
        at, depth = 0, 2  # 맨 위는 늘 처음 넣은 값
        while True:
            side = ⟦a[i] > a[at]⟧  # 거짓(0)은 왼쪽, 참(1)은 오른쪽
            if child[at][side] == ⟦0⟧:
                child[at][side] = ⟦i⟧  # 빈자리를 만났다
                break
            at = ⟦child[at][side]⟧
            depth += 1
        deepest = max(deepest, depth)
    return deepest
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
a = [int(next(data)) for _ in range(n)]
print(tree_depth(a))
