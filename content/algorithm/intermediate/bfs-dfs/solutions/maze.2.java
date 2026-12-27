        // 한 걸음에 갈 수 있는 칸끼리 묶어서 나아간다
        boolean[][] seen = new boolean[h][w];
        seen[0][0] = true;
        Queue<int[]> queue = new ArrayDeque<>();
        queue.add(new int[] {0, 0});
        int[][] ways = {{0, 1}, {1, 0}, {0, -1}, {-1, 0}};
        for (int steps = 0; !queue.isEmpty(); steps++) {
            if (seen[h - 1][w - 1]) return steps;
            for (int left = queue.size(); left > 0; left--) {
                int[] at = queue.poll();
                for (int[] way : ways) {
                    int y = at[0] + way[0], x = at[1] + way[1];
                    if (y < 0 || y >= h || x < 0 || x >= w || g[y][x] == 1 || seen[y][x]) continue;
                    seen[y][x] = true;
                    queue.add(new int[] {y, x});
                }
            }
        }
        return -1;
