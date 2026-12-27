    // 바로 앞 줄만 있으면 된다
    int m = (int)strlen(b);
    int before[1001] = {0}, now[1001] = {0};
    for (; *a; a++) {
        for (int j = 1; j <= m; j++) {
            if (*a == b[j - 1]) now[j] = before[j - 1] + 1;
            else now[j] = before[j] > now[j - 1] ? before[j] : now[j - 1];
        }
        memcpy(before, now, sizeof now);
    }
    return before[m];
