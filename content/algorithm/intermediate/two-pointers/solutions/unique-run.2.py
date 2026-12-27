    # 구간에 든 글자를 집합에 담고, 겹치면 왼쪽부터 뺀다
    seen = set()
    l = best = 0
    for r, c in enumerate(s):
        while c in seen:
            seen.remove(s[l])
            l += 1
        seen.add(c)
        best = max(best, r - l + 1)
    return best
