        // 2차원 표: best[i][w]는 앞의 i개로 무게 w까지 담을 때의 가치
        int n = items.length;
        int[][] best = new int[n + 1][limit + 1];
        for (int i = 1; i <= n; i++) {
            int weight = items[i - 1][0], value = items[i - 1][1];
            for (int w = 0; w <= limit; w++) {
                best[i][w] = best[i - 1][w];
                if (w >= weight) best[i][w] = Math.max(best[i][w], best[i - 1][w - weight] + value);
            }
        }
        return best[n][limit];
