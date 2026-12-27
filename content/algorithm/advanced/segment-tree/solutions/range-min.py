import sys


def answer_all(a: list[int], queries: list[list[int]]) -> list[int]:
    # <solve> return []
    n = len(a)
    tree = [0] * n + a  # n번부터가 원래 값, i번은 2i와 2i+1 중 작은 값
    for i in range(n - 1, 0, -1):
        tree[i] = min(tree[2 * i], tree[2 * i + 1])
    answers = []
    for kind, x, y in queries:
        if kind == 1:
            i = ⟦n + x - 1⟧
            tree[i] = y
            while ⟦i > 1⟧:  # 위로 올라가며 다시 고른다
                i //= 2
                tree[i] = ⟦min(tree[2 * i], tree[2 * i + 1])⟧
            continue
        best, l, r = ⟦float("inf")⟧, n + x - 1, n + y  # l은 넣고 r은 뺀 구간
        while l < r:
            if ⟦l % 2 == 1⟧:
                best = min(best, tree[l])
                l += 1
            if r % 2 == 1:
                r -= 1
                best = min(best, tree[r])
            l //= 2
            r //= 2
        answers.append(best)
    return answers
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
q = int(next(data))
a = [int(next(data)) for _ in range(n)]
queries = [[int(next(data)) for _ in range(3)] for _ in range(q)]
print(*answer_all(a, queries))
