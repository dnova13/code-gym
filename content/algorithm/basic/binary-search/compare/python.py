from bisect import bisect_left, bisect_right

nums = [1, 3, 3, 3, 7]
left = bisect_left(nums, 3)    # 3이 처음 나오는 위치
right = bisect_right(nums, 3)  # 3이 끝난 다음 위치
print(left, right, right - left)
