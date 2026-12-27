import sys


def find(nums, target):
    # <solve> return -1
    lo, hi = 0, len(nums) - 1
    while ⟦lo <= hi⟧:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = ⟦mid + 1⟧
        else:
            hi = ⟦mid - 1⟧
    return -1
    # <end>


data = list(map(int, sys.stdin.read().split()))
n, q = data[0], data[1]
nums = data[2:2 + n]
print("\n".join(str(find(nums, t)) for t in data[2 + n:]))
