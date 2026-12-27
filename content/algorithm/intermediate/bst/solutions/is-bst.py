import sys


def is_search_tree(nodes: list[list[int]]) -> bool:
    # <solve> return False
    stack, now, before = [], 1, float("-inf")  # before: 바로 앞에 본 값
    while now or stack:
        while now:  # 왼쪽 끝까지 내려가며 쌓는다
            stack.append(now)
            now = ⟦nodes[now - 1][1]⟧
        value, _, right = nodes[stack.pop() - 1]
        if ⟦value <= before⟧:
            return False  # 왼쪽 → 나 → 오른쪽 순서로 늘 커져야 한다
        before = ⟦value⟧
        now = ⟦right⟧
    return True
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
nodes = [[int(next(data)) for _ in range(3)] for _ in range(n)]
print("yes" if is_search_tree(nodes) else "no")
