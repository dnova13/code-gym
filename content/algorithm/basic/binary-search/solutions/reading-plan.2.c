    // 될 때마다 답을 적어 두고 더 작은 쪽을 찾는다
    int lo = longest, hi = total, best = total;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (days_needed(pages, n, mid) <= d) {
            best = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    return best;
