        // 동전을 하나씩 더 쓸 수 있게 하며 표를 고친다
        int[] best = new int[amount + 1];
        Arrays.fill(best, amount + 1);
        best[0] = 0;
        for (int c : unit) {
            for (int x = c; x <= amount; x++) {
                best[x] = Math.min(best[x], best[x - c] + 1);
            }
        }
        return best[amount] <= amount ? best[amount] : -1;
