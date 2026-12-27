    // 구간에 든 글자를 표시하고, 겹치면 왼쪽부터 지운다
    char seen[128] = {0};
    int l = 0, best = 0;
    for (int r = 0; s[r] != '\0'; r++) {
        while (seen[(int)s[r]]) seen[(int)s[l++]] = 0;
        seen[(int)s[r]] = 1;
        if (r - l + 1 > best) best = r - l + 1;
    }
    return best;
