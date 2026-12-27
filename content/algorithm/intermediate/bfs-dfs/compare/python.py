from collections import deque


def visit_order(n: int, edges: list[list[int]]) -> list[int]:
    near = [[] for _ in range(n)]  # 점마다 이웃 목록
    for a, b in edges:
        near[a].append(b)
        near[b].append(a)
    seen = {0}
    queue = deque([0])
    order = []
    while queue:
        at = queue.popleft()  # pop으로 바꾸면 깊이 우선에 가까워진다
        order.append(at)
        for to in near[at]:
            if to not in seen:
                seen.add(to)  # 넣을 때 표시한다
                queue.append(to)
    return order


print(*visit_order(5, [[0, 1], [0, 2], [1, 3], [2, 4]]))
