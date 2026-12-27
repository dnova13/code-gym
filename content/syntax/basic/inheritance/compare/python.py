from abc import ABC, abstractmethod

class Shape(ABC):  # 약속. 직접 만들 수 없다
    @abstractmethod
    def area(self) -> float: ...

    def show(self) -> str:
        return f"{type(self).__name__} {self.area()}"

class Rect(Shape):
    def __init__(self, w: float, h: float):
        self.w = w
        self.h = h

    def area(self) -> float:
        return self.w * self.h

class Square(Rect):
    def __init__(self, side: float):
        super().__init__(side, side)  # 부모 생성자를 직접 부른다

    def show(self) -> str:
        return "정사각형 = " + super().show()

for shape in [Rect(2, 3), Square(2)]:
    print(shape.show())
print(isinstance(Square(1), Rect))
