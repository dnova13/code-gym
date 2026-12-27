    # 왼쪽을 하나씩 옮기며, 모자라면 오른쪽을 늘린다
    n = len(a)
    r = total = 0
    best = n + 1
    for l in range(n):
        while r < n and total < target:
            total += a[r]
            r += 1
        if total < target:
            break
        best = min(best, r - l)
        total -= a[l]
    return best if best <= n else 0
