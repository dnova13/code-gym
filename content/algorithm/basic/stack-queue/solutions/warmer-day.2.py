    # 뒤에서부터 채우면, 이미 구한 답만큼 건너뛸 수 있다
    n = len(temps)
    wait = [0] * n
    for i in range(n - 2, -1, -1):
        j = i + 1
        while j < n and temps[j] <= temps[i]:
            j = j + wait[j] if wait[j] > 0 else n
        if j < n:
            wait[i] = j - i
    return wait
