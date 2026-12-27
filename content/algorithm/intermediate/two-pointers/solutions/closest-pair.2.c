    // 수마다 더해서 0에 가까워지는 자리를 이분 탐색으로 찾는다
    qsort(a, (size_t)n, sizeof *a, ascending);
    int best = INT_MAX;
    for (int i = 0; i < n - 1; i++) {
        int lo = i + 1, hi = n - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[i] + a[mid] < 0) lo = mid + 1;
            else hi = mid;
        }
        if (abs(a[i] + a[lo]) < best) best = abs(a[i] + a[lo]);
        if (lo > i + 1 && abs(a[i] + a[lo - 1]) < best) best = abs(a[i] + a[lo - 1]);
    }
    return best;
