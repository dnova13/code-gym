    # 한 걸음에 갈 수 있는 칸끼리 묶어서 나아간다
    seen = [[False] * w for _ in range(h)]
    seen[0][0] = True
    now = [(0, 0)]
    steps = 0
    while now:
        if seen[h - 1][w - 1]:
            return steps
        after = []
        for y, x in now:
            for ny, nx in ((y, x + 1), (y + 1, x), (y, x - 1), (y - 1, x)):
                if 0 <= ny < h and 0 <= nx < w and g[ny][nx] == 0 and not seen[ny][nx]:
                    seen[ny][nx] = True
                    after.append((ny, nx))
        now = after
        steps += 1
    return -1
