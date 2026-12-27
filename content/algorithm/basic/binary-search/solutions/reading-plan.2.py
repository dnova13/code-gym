    # 될 때마다 답을 적어 두고 더 작은 쪽을 찾는다
    lo, hi = max(pages), sum(pages)
    best = hi
    while lo <= hi:
        mid = (lo + hi) // 2
        if days_needed(pages, mid) <= d:
            best = mid
            hi = mid - 1
        else:
            lo = mid + 1
    return best
