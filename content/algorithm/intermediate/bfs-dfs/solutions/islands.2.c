    // BFS로 땅을 하나씩 넓혀 간다
    int count = 0;
    int *queue = malloc((size_t)(h * w) * sizeof *queue);
    const int dy[] = {0, 1, 0, -1}, dx[] = {1, 0, -1, 0};
    for (int start = 0; start < h * w; start++) {
        if (g[start / w][start % w] == 0) continue;
        count++;
        g[start / w][start % w] = 0;
        int head = 0, tail = 0;
        queue[tail++] = start;
        while (head < tail) {
            int at = queue[head++];
            for (int d = 0; d < 4; d++) {
                int y = at / w + dy[d], x = at % w + dx[d];
                if (y < 0 || y >= h || x < 0 || x >= w || g[y][x] == 0) continue;
                g[y][x] = 0;
                queue[tail++] = y * w + x;
            }
        }
    }
    free(queue);
    return count;
