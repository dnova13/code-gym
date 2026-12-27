    // 끝을 포함하지 않는 범위로 target 이상이 처음 나오는 자리를 찾는다
    var lo = 0
    var hi = nums.size
    while (lo < hi) {
        val mid = lo + (hi - lo) / 2
        if (nums[mid] < target) lo = mid + 1 else hi = mid
    }
    return if (lo < nums.size && nums[lo] == target) lo else -1
