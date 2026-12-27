MAX_RETRY = 3  # 상수 문법은 없다. 대문자로 '바꾸지 말자'고 약속한다

name = "kim"
count = 0
count += 1

price: float = 9.5  # 타입은 적어도 실행할 때 검사하지 않는다
a, b = 1, 2         # 여러 개 한 번에
a, b = b, a         # 값 바꾸기

print(name, count, price, a, b, MAX_RETRY)
