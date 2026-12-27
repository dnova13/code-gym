**정해진 몇 가지 중 하나인 값(enum)과, 모양을 보고 나누는 문법(패턴 매칭).** 함께 쓰면 빠뜨린 경우를 컴파일러가 찾아 줍니다.

## 언제 쓰나

- 주문 상태처럼 가능한 값이 정해져 있을 때. 문자열로 두면 오타를 아무도 못 잡습니다.
- 종류마다 담는 값이 다를 때: 성공이면 데이터, 실패면 메시지

## 언어별 문법

| 언어 | 정해진 값 | 종류마다 값이 다를 때 | 나누기 |
|---|---|---|---|
| Kotlin | `enum class Color { RED, BLUE }` | `sealed interface` | `when (x) { is A -> … }` |
| Java | `enum Color { RED, BLUE }` | `sealed interface`와 `record` | `switch (x) { case A(int n) -> … }` |
| Go | `const ( Red = iota; Blue )` | 인터페이스 | `switch v := x.(type) { case A: … }` |
| Python | `class Color(Enum): RED = 1` | 데이터 클래스 여러 개 | `match x:` / `case A(n):` |
| TypeScript | `type Color = "red" \| "blue"` | 구분용 속성이 있는 유니언 | `switch (x.kind) { … }` |
| JavaScript | `Object.freeze({ RED: "red" })` | 구분용 속성이 있는 객체 | `switch (x.kind) { … }` |
| C | `enum Color { RED, BLUE };` | 구분용 enum과 `union` | `switch (x.kind) { … }` |
| C++ | `enum class Color { Red, Blue };` | `std::variant<A, B>` | `std::visit(…, x)` |

## 빠뜨린 경우를 찾아 주나

| 언어 | 새 종류를 추가하고 처리를 잊으면 |
|---|---|
| Kotlin, Java | `when`, `switch`가 값을 만들 때 **컴파일 에러** (`else`, `default`를 쓰지 않아야 함) |
| TypeScript | `never`로 확인하는 코드를 넣으면 컴파일 에러 |
| C, C++ | enum의 `switch`는 경고(`-Wall`), `std::visit`은 컴파일 에러 |
| Go, Python, JavaScript | 알려주지 않음. 마지막에 에러를 내는 줄을 둔다 |

## 자주 하는 실수

- **Kotlin의 `when`에 `else`를 넣으면 새 종류를 추가해도 알려주지 않습니다.** 모두 적는 편이 안전합니다.
- **Java에서 enum의 `ordinal()`을 저장하지 않습니다.** 순서를 바꾸면 뜻이 달라집니다. `name()`을 씁니다.
- **Go의 `iota` enum에는 아무 숫자나 들어갈 수 있습니다.** 0은 "정해지지 않음"으로 비워 두면 실수를 찾기 쉽습니다.
- **Python의 `match`에서 `case RED:`는 비교가 아니라 새 변수입니다.** `case Color.RED:`처럼 점을 붙입니다.
- **TypeScript에서는 `enum`보다 문자열 유니언을 더 많이 씁니다.** 실행 코드가 생기지 않고 다루기 쉽습니다.
- **JavaScript에는 enum이 없습니다.** 얼린 객체나 `Symbol`로 흉내 냅니다.
- **C의 `union`은 어떤 칸을 썼는지 기억하지 않습니다.** 구분용 값을 꼭 함께 둡니다.
- **C++의 `enum`보다 `enum class`를 씁니다.** 그냥 `enum`은 이름이 밖으로 새고 정수로 저절로 바뀝니다.
