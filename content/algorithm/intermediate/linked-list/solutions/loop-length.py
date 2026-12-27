import sys


def loop_length(next: list[int]) -> int:
    # <solve> return -1
    slow = fast = 0
    while True:
        if fast == -1 or ⟦next[fast] == -1⟧:  # 밖으로 나갔다
            return 0
        slow = next[slow]
        fast = ⟦next[next[fast]]⟧
        if ⟦slow == fast⟧:
            break

    count = 1
    at = next[slow]
    while at != ⟦slow⟧:
        at = next[at]
        count += 1
    return count
    # <end>


data = iter(sys.stdin.read().split())
n = int(next(data))
next = [int(next(data)) for _ in range(n)]
print(loop_length(next))
