from collections import deque


def last_person(n: int, k: int) -> int:
    line = deque(range(1, n + 1))  # 둥글게 앉아 k번째마다 나간다
    while len(line) > 1:
        for _ in range(k - 1):
            line.append(line.popleft())  # 맨 뒤로 보낸다
        line.popleft()
    return line[0]


print(last_person(7, 3))
