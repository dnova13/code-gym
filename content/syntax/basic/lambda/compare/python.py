add = lambda a, b: a + b
print(add(2, 3))

nums = [3, 1, 2]
print([n * 2 for n in nums])                # map 대신 리스트 표현식을 많이 쓴다
print(sorted(nums, key=lambda n: -n))

words = ["banana", "kiwi", "apple"]
print(max(words, key=lambda w: len(w)))     # 가장 긴 단어
