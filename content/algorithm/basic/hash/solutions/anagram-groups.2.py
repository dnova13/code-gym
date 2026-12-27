    # 정렬하는 대신 글자마다 센 횟수를 키로 쓴다
    keys = set()
    for w in words:
        count = [0] * 26
        for c in w:
            count[ord(c) - ord("a")] += 1
        keys.add(tuple(count))
    return len(keys)
