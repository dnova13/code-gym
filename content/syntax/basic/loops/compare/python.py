for i in range(3):            # 0 1 2
    print(i, end=" ")
for i in range(3, 0, -1):     # 3 2 1
    print(i, end=" ")
print()

names = ["kim", "lee"]
for i, name in enumerate(names):
    print(i, name)

for name, age in zip(names, [20, 30]):  # 두 목록을 나란히
    print(name, age)

n = 10
while n > 1:
    n //= 2
print(n)

for x in [1, 3, 5]:
    if x % 2 == 0:
        break
else:                         # break 없이 끝나면 실행된다
    print("짝수 없음")
