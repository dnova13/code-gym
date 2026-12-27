from functools import reduce

users = [("kim", 20), ("lee", 15), ("park", 32)]

print([name for name, _ in users])                    # 바꾸기
print([name for name, age in users if age >= 19])     # 고르고 바꾸기
print(sum(age for _, age in users))                   # 모으기
print(max(users, key=lambda u: u[1])[0])
print(sorted(age for _, age in users))
print(any(age > 30 for _, age in users))
print("/".join(name for name, _ in users))
print(reduce(lambda a, b: a * b, [1, 2, 3, 4]))       # 직접 모으기
print(list(map(str, [1, 2])))                         # map은 list로 감싼다
