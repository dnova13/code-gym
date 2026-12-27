from dataclasses import dataclass
from enum import Enum, auto

class Level(Enum):
    LOW = auto()
    HIGH = auto()

@dataclass
class Circle:
    r: int

@dataclass
class Rect:
    w: int
    h: int

def area(shape) -> int:
    match shape:
        case Circle(r):               # 분해
            return 3 * r * r
        case Rect(w, h) if w == h:    # 조건 붙이기
            return w * w
        case Rect(w, h):
            return w * h
        case []:                      # 리스트의 모양도 볼 수 있다
            return 0
        case _:                       # 나머지
            raise ValueError(f"모르는 도형: {shape}")

print(Level.LOW.name, Level["HIGH"], [x.name for x in Level])
print(area(Circle(2)), area(Rect(3, 4)), area([]))

match {"type": "move", "x": 3}:
    case {"type": "move", "x": x}:
        print("이동", x)
