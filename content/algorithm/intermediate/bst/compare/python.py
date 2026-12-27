class Node:
    def __init__(self, value: int):
        self.value = value
        self.left = self.right = None


def insert(node: Node | None, value: int) -> Node:  # 넣은 뒤의 맨 위 노드를 돌려준다
    if node is None:
        return Node(value)
    if value < node.value:
        node.left = insert(node.left, value)  # 작으면 왼쪽
    else:
        node.right = insert(node.right, value)  # 크면 오른쪽
    return node


def walk(node: Node | None) -> list[int]:  # 왼쪽 → 나 → 오른쪽 순서로 적으면 정렬된 순서가 된다
    return [] if node is None else [*walk(node.left), node.value, *walk(node.right)]


def sorted_order(a: list[int]) -> list[int]:
    root = None
    for x in a:
        root = insert(root, x)
    return walk(root)


a = [5, 3, 8, 1, 4]
print(*sorted_order(a))
