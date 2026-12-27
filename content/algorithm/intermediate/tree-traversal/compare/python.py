def inorder(tree: list[list[int]]) -> list[int]:
    def visit(node: int):  # 제너레이터로 하나씩 내준다
        if node == -1:
            return
        left, right = tree[node]
        yield from visit(left)
        yield node  # 이 줄이 맨 위면 전위, 맨 아래면 후위
        yield from visit(right)

    return list(visit(0))


print(*inorder([[1, 2], [3, 4], [-1, -1], [-1, -1], [-1, -1]]))
