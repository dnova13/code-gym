import sys


def level_max(tree: list[list[int]]) -> list[int]:
    # <solve> return []
    best = []
    level = [⟦0⟧]
    while level:
        best.append(⟦max⟧(tree[at][0] for at in level))
        level = [child for at in ⟦level⟧ for child in tree[at][1:] if child != ⟦-1⟧]  # 다음 층
    return best
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
tree = [[int(next(data)) for _ in range(3)] for _ in range(n)]
print(*level_max(tree))
