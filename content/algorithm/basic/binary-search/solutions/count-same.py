import sys


def lower_bound(nums, target):
    """target 이상이 처음 나오는 위치"""
    # <solve> return 0
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if ⟦nums[mid] < target⟧:
            lo = mid + 1
        else:
            hi = ⟦mid⟧
    return lo
    # <end>


data = list(map(int, sys.stdin.read().split()))
n, q = data[0], data[1]
nums = data[2:2 + n]
print("\n".join(str(lower_bound(nums, ⟦x + 1⟧) - lower_bound(nums, x)) for x in data[2 + n:]))
