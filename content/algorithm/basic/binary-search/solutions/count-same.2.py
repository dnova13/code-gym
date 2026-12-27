    # 될 때마다 답을 적어 두고 더 앞을 찾는다
    lo, hi = 0, len(nums) - 1
    first = len(nums)
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] >= target:
            first = mid
            hi = mid - 1
        else:
            lo = mid + 1
    return first
