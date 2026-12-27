def max_window(a: list[int], k: int) -> int:
    window = sum(a[:k])
    best = window
    for r in range(k, len(a)):
        window += a[r] - a[r - k]  # 새 값을 넣고 맨 왼쪽을 뺀다
        best = max(best, window)
    return best


print(max_window([1, 5, 2, 7, 3], 2))
