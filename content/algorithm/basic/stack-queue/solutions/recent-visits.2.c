    // 줄어들지 않는 수이므로 시작 위치를 이분 탐색으로 찾는다
    for (int i = 0; i < n; i++) {
        int lo = 0, hi = i;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (times[mid] < times[i] - span) lo = mid + 1;
            else hi = mid;
        }
        out[i] = i - lo + 1;
    }
