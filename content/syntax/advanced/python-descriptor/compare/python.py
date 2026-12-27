class Positive:
    def __set_name__(self, owner, name):  # 속성 이름을 받아 둔다
        self.name = name

    def __get__(self, obj, owner):
        if obj is None:  # 클래스에서 바로 읽을 때
            return self
        return obj.__dict__[self.name]

    def __set__(self, obj, value):
        if value <= 0:
            raise ValueError(f"{self.name}은 0보다 커야 합니다")
        obj.__dict__[self.name] = value  # 객체마다 따로 저장한다

class Item:
    price = Positive()  # 한 번 만들어 여러 속성에 쓴다
    count = Positive()

    def __init__(self, price, count):
        self.price = price
        self.count = count

item = Item(100, 2)
print(item.price * item.count)
try:
    item.count = 0
except ValueError as e:
    print(e)

class lazy:  # __get__만 있는 디스크립터
    def __init__(self, f):
        self.f = f
    def __get__(self, obj, owner):
        print("계산")
        value = obj.__dict__[self.f.__name__] = self.f(obj)  # 다음부터는 객체에서 바로 찾는다
        return value

class Circle:
    @lazy
    def area(self): return 3.14

c = Circle()
print(c.area, c.area)
