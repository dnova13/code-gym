from collections import Counter

nums = [3, 1]
nums.append(2)
nums.sort()
print(nums, nums[0], nums[-1], nums[1:], len(nums), 2 in nums)

ages = {"kim": 20}
ages["lee"] = 30
print(ages["kim"], ages.get("park"), ages.get("park", 0))

for name, age in ages.items():
    print(name, age)

squares = [n * n for n in nums if n > 1]    # 리스트 컴프리헨션
length = {name: len(name) for name in ages} # 딕셔너리 컴프리헨션
print(squares, length)
print(Counter("hello"))                     # 개수 세기
