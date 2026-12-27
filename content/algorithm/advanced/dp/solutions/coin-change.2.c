    // 동전을 하나씩 더 쓸 수 있게 하며 표를 고친다
    int best[10001] = {0};
    for (int x = 1; x <= amount; x++) best[x] = amount + 1;
    for (int i = 0; i < units; i++) {
        for (int x = unit[i]; x <= amount; x++) {
            if (best[x - unit[i]] + 1 < best[x]) best[x] = best[x - unit[i]] + 1;
        }
    }
    return best[amount] <= amount ? best[amount] : -1;
