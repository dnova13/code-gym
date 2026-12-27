    // 될 때마다 답을 적어 두고 더 앞을 찾는다
    var lo = 0
    var hi = nums.lastIndex
    var first = nums.size
    while (lo <= hi) {
        val mid = lo + (hi - lo) / 2
        if (nums[mid] >= target) {
            first = mid
            hi = mid - 1
        } else {
            lo = mid + 1
        }
    }
    return first
