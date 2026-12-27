from collections.abc import Callable
from typing import Protocol, Self

class Box[T]:  # Python 3.12부터 쓸 수 있는 짧은 문법
    def __init__(self, value: T):
        self.value = value

    def map[R](self, f: Callable[[T], R]) -> "Box[R]":
        return Box(f(self.value))

class Comparable(Protocol):  # 이 모양이면 된다는 조건
    def __gt__(self, other: Self, /) -> bool: ...

def biggest[T: Comparable](items: list[T]) -> T:
    best = items[0]
    for item in items:
        if item > best:
            best = item
    return best

print(Box(3).map(lambda n: f"숫자 {n}").value)
print(biggest([3, 9, 4]), biggest(["b", "a"]))
print(Box[int]("글자").value)  # 실행할 때는 검사하지 않는다
