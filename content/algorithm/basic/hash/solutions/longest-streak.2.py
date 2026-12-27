    # 정렬해서 앞의 날과 이어지는지 본다
    days.sort()
    best = length = 1
    for i in range(1, len(days)):
        if days[i] == days[i - 1]:
            continue
        length = length + 1 if days[i] == days[i - 1] + 1 else 1
        best = max(best, length)
    return best
