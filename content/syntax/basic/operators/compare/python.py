print(7 / 2, 7 // 2, 7 % 3, -7 % 3)
print(2 ** 3)

a = [1, 2]
b = [1, 2]
print(a == b, a is b)        # 내용 비교, 같은 객체인지

n = 5
print("짝수" if n % 2 == 0 else "홀수")
print(1 <= n <= 10)          # 비교를 이어 쓸 수 있다
print(n > 3 and not n > 10)
print(5 & 3)                 # 비트 계산: 1
