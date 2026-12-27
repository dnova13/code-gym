import sys


class Node:
    def __init__(self, value: int, next: "Node | None" = None):
        self.value, self.next = value, next


def reversed(a: list[int]) -> list[int]:
    # <solve> return []
    head = None
    for x in a[::-1]:
        head = Node(x, head)

    prev, node = ⟦None⟧, head
    while node:
        following = ⟦node.next⟧
        node.next = ⟦prev⟧
        prev = ⟦node⟧
        node = following

    out = []
    node = ⟦prev⟧
    while node:
        out.append(node.value)
        node = node.next
    return out
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
a = [int(next(data)) for _ in range(n)]
print(*reversed(a))
