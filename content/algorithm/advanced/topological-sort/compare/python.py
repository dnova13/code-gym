def order(n: int, rules: list[list[int]]) -> list[int]:
    waiting = [[] for _ in range(n)]  # 그것을 기다리는 일들
    left = [0] * n  # 앞에 남은 일의 수
    for first, after in rules:
        waiting[first].append(after)
        left[after] += 1
    order = [i for i in range(n) if left[i] == 0]  # 큐로도 쓴다
    for at in order:  # 도는 동안 뒤에 붙은 것도 이어서 돈다
        for after in waiting[at]:
            left[after] -= 1
            if left[after] == 0:
                order.append(after)
    return order  # n개보다 적으면 고리가 있다. 표준 라이브러리 graphlib도 있다


print(*order(4, [[0, 1], [0, 2], [1, 3], [2, 3]]))
