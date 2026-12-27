    // 한 걸음에 갈 수 있는 칸끼리 묶어서 나아간다
    int size = h * w, head = 0, tail = 0, answer = -1;
    char *seen = calloc((size_t)size, sizeof *seen);
    int *queue = malloc((size_t)size * sizeof *queue);
    const int dy[] = {0, 1, 0, -1}, dx[] = {1, 0, -1, 0};
    seen[0] = 1;
    queue[tail++] = 0;
    for (int steps = 0; head < tail && answer == -1; steps++) {
        if (seen[size - 1]) answer = steps;
        for (int end = tail; head < end; head++) {
            int at = queue[head];
            for (int d = 0; d < 4; d++) {
                int y = at / w + dy[d], x = at % w + dx[d];
                if (y < 0 || y >= h || x < 0 || x >= w || g[y][x] == 1 || seen[y * w + x]) continue;
                seen[y * w + x] = 1;
                queue[tail++] = y * w + x;
            }
        }
    }
    free(seen);
    free(queue);
    return answer;
