    # times가 곧 큐이므로 시작 위치만 옮긴다
    counts = []
    start = 0
    for i, t in enumerate(times):
        while times[start] < t - span:
            start += 1
        counts.append(i - start + 1)
    return counts
