def discount(percent):
    return lambda price: price * (100 - percent) // 100

def counter():
    count = 0
    def up():
        nonlocal count  # 바깥 변수를 바꾸겠다고 알린다
        count += 1
        return count
    return up

sale = discount(10)
print(sale(1000), sale(500))

a, b = counter(), counter()
a()
print(a(), b())

wrong = [lambda: i for i in range(3)]      # 모두 마지막 i를 본다
right = [lambda i=i: i for i in range(3)]  # 만들 때의 값을 기본값으로 붙잡는다
print([f() for f in wrong], [f() for f in right])
