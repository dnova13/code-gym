    # 0에서 가까운 순서로 늘어놓으면 답은 이웃한 두 수다
    a.sort(key=abs)
    return min(abs(a[i] + a[i + 1]) for i in range(len(a) - 1))
