    // 될 때마다 답을 적어 두고 더 작은 쪽을 찾는다
    int lo = *std::max_element(pages.begin(), pages.end());
    int hi = std::accumulate(pages.begin(), pages.end(), 0);
    int best = hi;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (days_needed(pages, mid) <= d) {
            best = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    return best;
