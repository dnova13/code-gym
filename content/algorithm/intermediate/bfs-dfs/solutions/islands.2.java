        // BFS로 땅을 하나씩 넓혀 간다
        int count = 0;
        int[][] ways = {{0, 1}, {1, 0}, {0, -1}, {-1, 0}};
        for (int sy = 0; sy < h; sy++) {
            for (int sx = 0; sx < w; sx++) {
                if (g[sy][sx] == 0) continue;
                count++;
                g[sy][sx] = 0;
                Queue<int[]> queue = new ArrayDeque<>();
                queue.add(new int[] {sy, sx});
                while (!queue.isEmpty()) {
                    int[] at = queue.poll();
                    for (int[] way : ways) {
                        int y = at[0] + way[0], x = at[1] + way[1];
                        if (y < 0 || y >= h || x < 0 || x >= w || g[y][x] == 0) continue;
                        g[y][x] = 0;
                        queue.add(new int[] {y, x});
                    }
                }
            }
        }
        return count;
