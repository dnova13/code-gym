class Node:
    def __init__(self, value: int, next: "Node | None" = None):
        self.value, self.next = value, next


def middle(a: list[int]) -> int:
    head = None
    for x in reversed(a):  # 뒤에서부터 잇는다
        head = Node(x, head)
    slow = fast = head
    while fast and fast.next:  # 토끼는 두 칸, 거북이는 한 칸
        slow, fast = slow.next, fast.next.next
    return slow.value


print(middle([1, 2, 3, 4, 5]))
