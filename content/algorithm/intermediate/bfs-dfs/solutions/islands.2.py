    # BFS로 땅을 하나씩 넓혀 간다
    count = 0
    for sy in range(h):
        for sx in range(w):
            if g[sy][sx] == 0:
                continue
            count += 1
            g[sy][sx] = 0
            queue = [(sy, sx)]
            for y, x in queue:  # 도는 동안 뒤에 붙는 것도 이어서 돈다
                for ny, nx in ((y, x + 1), (y + 1, x), (y, x - 1), (y - 1, x)):
                    if 0 <= ny < h and 0 <= nx < w and g[ny][nx] == 1:
                        g[ny][nx] = 0
                        queue.append((ny, nx))
    return count
