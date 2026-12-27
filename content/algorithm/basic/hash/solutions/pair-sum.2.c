    // 먼저 전부 세어 두고 짝을 더한다. 짝마다 두 번 세므로 반으로 나눈다
    for (int i = 0; i < n; i++) {
        int at = slot(a[i]);
        keys[at] = a[i];
        counts[at]++;
    }
    long long pairs = 0;
    for (int i = 0; i < n; i++) {
        pairs += counts[slot(target - a[i])];
        if (a[i] * 2 == target) pairs--; // 자기 자신은 짝이 아니다
    }
    return pairs / 2;
