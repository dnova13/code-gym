**관련 있는 값과 함수를 하나로 묶은 틀.** 틀(클래스)로 실제 값(객체)을 여러 개 찍어 냅니다.

## 언제 쓰나

- 항상 함께 다니는 값을 묶을 때 (이름, 잔액, 계좌번호)
- 값을 아무렇게나 바꾸지 못하게 하고, 정해진 함수로만 바꾸게 할 때

## 언어별 문법

| 언어 | 정의와 생성자 | 객체 만들기 | 자기 자신 |
|---|---|---|---|
| Kotlin | `class User(val name: String)` | `User("kim")` | `this` (보통 생략) |
| Java | `class User { User(String name) { … } }` | `new User("kim")` | `this` (보통 생략) |
| Go | `type User struct { Name string }` | `User{Name: "kim"}` | 받는 쪽 이름을 직접 정함 |
| Python | `class User:` / `def __init__(self, name):` | `User("kim")` | `self` (**꼭 적음**) |
| TypeScript | `class User { constructor(public name: string) {} }` | `new User("kim")` | `this` (**꼭 적음**) |
| JavaScript | `class User { constructor(name) { … } }` | `new User("kim")` | `this` (**꼭 적음**) |
| C | `typedef struct { char name[20]; } User;` | `User u = {"kim"};` | 포인터 인자로 직접 넘김 |
| C++ | `class User { public: User(std::string name) … };` | `User u("kim");` | `this->` (보통 생략) |

## 메서드와 정적 메서드

| 언어 | 메서드 | 객체 없이 부르는 함수 |
|---|---|---|
| Kotlin | `fun hi() = "hi $name"` | `companion object { fun of() = … }` |
| Java | `String hi() { return "hi " + name; }` | `static User of() { … }` |
| Go | `func (u User) Hi() string { … }` | 그냥 함수 `func NewUser() User` |
| Python | `def hi(self):` | `@staticmethod`, `@classmethod` |
| TypeScript, JavaScript | `hi() { return "hi " + this.name; }` | `static of() { … }` |
| C | `void user_hi(const User *u)` | 그냥 함수 |
| C++ | `std::string hi() const { … }` | `static User of() { … }` |

## 출력했을 때 보이는 글

| 언어 | 정하는 방법 |
|---|---|
| Kotlin | `override fun toString() = …` |
| Java | `@Override public String toString() { … }` |
| Go | `func (u User) String() string { … }` |
| Python | `def __str__(self):`, 개발용은 `__repr__` |
| TypeScript, JavaScript | `toString() { … }` (템플릿 문자열에 넣을 때) |
| C | 출력 함수를 따로 만듦 |
| C++ | `operator<<`를 정의 |

## 자주 하는 실수

- **Kotlin에서 생성자에 `val`이나 `var`를 빼면 속성이 되지 않습니다.** 만들 때만 쓰고 사라집니다.
- **Java에서 `name = name;`은 아무 일도 하지 않습니다.** 인자가 필드를 가립니다. `this.name = name;`으로 씁니다.
- **Go에서 값을 바꾸는 메서드는 포인터로 받아야 합니다.** `func (u *User)`가 아니면 복사본만 바뀝니다.
- **Python의 메서드는 첫 인자로 `self`를 받아야 합니다.** 빼먹으면 부를 때 인자 개수가 안 맞는다는 에러가 납니다.
- **Python에서 클래스 바로 아래에 만든 리스트는 모든 객체가 함께 씁니다.** `__init__` 안에서 만듭니다.
- **JavaScript, TypeScript에서 메서드를 변수에 담아 넘기면 `this`를 잃습니다.** `() => user.hi()`로 감쌉니다.
- **C++ 클래스 정의 끝에는 세미콜론이 필요합니다.** C의 구조체도 같습니다.
- **C++의 `class`는 기본이 비공개입니다.** `public:`을 적어야 밖에서 쓸 수 있습니다.
