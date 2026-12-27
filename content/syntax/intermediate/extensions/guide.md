**이미 있는 타입이나 함수에, 원래 코드를 고치지 않고 기능을 더하는 방법.** 타입에 함수를 붙이는 것이 확장, 함수를 감싸서 앞뒤에 일을 더하는 것이 데코레이터입니다.

## 언제 쓰나

- 표준 라이브러리의 문자열이나 리스트에 자주 쓰는 함수를 붙이고 싶을 때
- 실행 시간 재기, 기록 남기기, 다시 시도하기처럼 여러 함수에 똑같이 넣을 일이 있을 때

## 타입에 함수 붙이기

| 언어 | 방법 | 부르기 |
|---|---|---|
| Kotlin | `fun String.shout() = uppercase() + "!"` | `"hi".shout()` |
| Java | 없음. `static` 도우미 메서드 | `Texts.shout("hi")` |
| Go | 새 타입을 만들고 메서드를 붙임 | `Text("hi").Shout()` |
| Python | 됨(직접 만든 클래스만). 보통은 함수로 | `shout("hi")` |
| TypeScript, JavaScript | `prototype`에 붙일 수 있지만 피함. 함수로 | `shout("hi")` |
| C | 없음. 그냥 함수 | `shout(text)` |
| C++ | 없음. 그냥 함수나 `operator` | `shout(text)` |

## 함수 감싸기

| 언어 | 방법 |
|---|---|
| Kotlin | 람다를 받는 함수: `timed { … }` |
| Java | 람다를 받는 메서드, 인터페이스를 감싸는 클래스 |
| Go | `func logged(f Handler) Handler` (미들웨어) |
| Python | `@timed` (데코레이터 문법) |
| TypeScript, JavaScript | `const g = logged(f)`, 클래스에는 `@logged` |
| C | 함수 포인터를 받는 함수 |
| C++ | 템플릿 함수로 감싸기 |

## 안에서는 어떻게 동작하나

**Kotlin의 확장 함수**는 진짜로 클래스에 들어가지 않습니다. 첫 인자로 객체를 받는 보통 함수가 됩니다. 그래서 `private` 속성은 볼 수 없고, 이미 같은 이름의 메서드가 있으면 그쪽이 이깁니다.

**Python의 `@timed`**는 함수를 만든 뒤 바꿔치기하는 것입니다.

```text
@timed
def work(): ...

work = timed(work)   ← 이것과 똑같다
```

## 자주 하는 실수

- **Kotlin의 확장 함수는 변수의 타입을 보고 정해집니다.** 실제 객체가 자식이어도 부모의 확장이 불립니다.
- **Java에서 여러 겹으로 감쌀 때는 순서가 중요합니다.** 바깥에 있는 것이 먼저 실행됩니다.
- **Go에서는 다른 패키지의 타입에 메서드를 붙일 수 없습니다.** `type Text string`처럼 새 타입을 만듭니다.
- **Python에서 `functools.wraps`를 빼면 함수 이름이 `wrapper`로 바뀝니다.**
- **Python의 데코레이터는 인자를 그대로 넘겨야 합니다.** `*args, **kwargs`를 씁니다.
- **JavaScript, TypeScript에서 `Array.prototype`을 바꾸면 모든 코드에 영향을 줍니다.** 다른 라이브러리와 부딪힙니다.
- **JavaScript, TypeScript에서 감싼 함수의 결과를 돌려주는 것을 잊기 쉽습니다.** `return f(...args)`로 씁니다.
- **C에서 감쌀 때는 함수의 모양(인자와 반환 타입)이 같아야 합니다.**
- **C++에서 인자를 그대로 넘기려면 `std::forward`를 씁니다.** 그냥 넘기면 복사될 수 있습니다.
