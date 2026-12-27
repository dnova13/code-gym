    // 될 때마다 답을 적어 두고 더 앞을 찾는다
    int n = static_cast<int>(nums.size());
    int lo = 0, hi = n - 1, first = n;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] >= target) {
            first = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    return first;
