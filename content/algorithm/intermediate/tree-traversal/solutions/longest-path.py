import sys


def longest_path(tree: list[list[int]]) -> int:
    # <solve> return -1
    best = 0

    def height(node: int) -> int:  # 아래로 가장 긴 길의 노드 수
        ⟦nonlocal⟧ best
        if node == -1:
            return ⟦0⟧
        left, right = height(tree[node][0]), height(tree[node][1])
        best = max(best, ⟦left + right⟧)
        return ⟦1 + max(left, right)⟧

    height(0)
    return best
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
tree = [[int(next(data)) for _ in range(2)] for _ in range(n)]
print(longest_path(tree))
