    // 끝을 포함하지 않는 범위로 target 이상이 처음 나오는 자리를 찾는다
    int n = static_cast<int>(nums.size());
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] < target) lo = mid + 1;
        else hi = mid;
    }
    return lo < n && nums[lo] == target ? lo : -1;
