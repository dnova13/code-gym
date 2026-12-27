**이미 있는 클래스를 물려받아 고쳐 쓰는 것(상속)과, 어떤 기능이 있다고 약속하는 것(인터페이스).** 덕분에 서로 다른 객체를 같은 방법으로 다룰 수 있습니다.

## 언제 쓰나

- **인터페이스**: 종류가 달라도 같은 이름으로 부르고 싶을 때. 대부분 이쪽이 먼저입니다.
- **상속**: 진짜로 "~의 한 종류"이고, 코드까지 물려받을 때

## 상속

| 언어 | 물려받기 | 다시 정의 | 부모 부르기 |
|---|---|---|---|
| Kotlin | `class Dog : Animal("멍")` | `override fun sound()` | `super.sound()` |
| Java | `class Dog extends Animal` | `@Override String sound()` | `super.sound()` |
| Go | **없음.** 구조체 안에 넣기(임베딩) | 같은 이름으로 새로 만듦 | `d.Animal.Sound()` |
| Python | `class Dog(Animal):` | 같은 이름으로 새로 만듦 | `super().sound()` |
| TypeScript | `class Dog extends Animal` | `override sound()` | `super.sound()` |
| JavaScript | `class Dog extends Animal` | 같은 이름으로 새로 만듦 | `super.sound()` |
| C | **없음.** 구조체의 첫 칸에 부모를 넣기 | 함수 포인터를 바꿈 | 직접 부름 |
| C++ | `class Dog : public Animal` | `std::string sound() const override` | `Animal::sound()` |

## 인터페이스

| 언어 | 정의 | 구현 |
|---|---|---|
| Kotlin | `interface Shape { fun area(): Double }` | `class Circle : Shape` |
| Java | `interface Shape { double area(); }` | `class Circle implements Shape` |
| Go | `type Shape interface { Area() float64 }` | **적지 않음.** 메서드만 있으면 됨 |
| Python | `class Shape(ABC):`, `@abstractmethod` | `class Circle(Shape):` |
| TypeScript | `interface Shape { area(): number }` | `class Circle implements Shape` (모양만 맞아도 됨) |
| JavaScript | 없음 | 같은 이름의 메서드를 만들면 됨 |
| C | 함수 포인터를 담은 구조체 | 함수를 채워 넣음 |
| C++ | `virtual double area() const = 0;` | `class Circle : public Shape` |

## 자주 하는 실수

- **Kotlin의 클래스와 메서드는 기본이 상속 금지입니다.** 물려주려면 `open`을 붙입니다.
- **Java에서 필드는 다시 정의되지 않습니다.** 부모 타입 변수로 읽으면 부모의 값이 나옵니다.
- **Go에서 임베딩은 상속이 아닙니다.** 부모의 메서드 안에서 자식의 메서드가 불리지 않습니다.
- **Python에서 `__init__`을 새로 만들면 부모의 것은 불리지 않습니다.** `super().__init__()`을 직접 부릅니다.
- **JavaScript, TypeScript에서 자식 생성자는 `super()`를 먼저 불러야 합니다.** 그 전에는 `this`를 쓸 수 없습니다.
- **C에서 구조체를 부모 포인터로 바꿀 때 부모가 첫 칸에 있어야 합니다.**
- **C++에서 `virtual`이 없으면 부모 타입으로 불렀을 때 부모의 함수가 실행됩니다.**
- **C++에서 자식을 부모 값에 담으면 자식 부분이 잘려 나갑니다.** 참조나 포인터로 다룹니다.
- **C++의 부모 클래스에는 `virtual ~Shape() = default;`를 둡니다.** 없으면 부모 포인터로 지울 때 자식이 정리되지 않습니다.
