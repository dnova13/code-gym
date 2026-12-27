**타입을 나중에 정하도록 비워 둔 함수나 클래스.** `T`라는 빈칸을 두고, 쓸 때 `Int`나 `String`을 채워 넣습니다.

## 언제 쓰나

- 하는 일은 같은데 타입만 다를 때: 상자, 목록, 결과 묶음
- `any`나 `Object`로 받으면 꺼낼 때 다시 확인해야 합니다. 제네릭은 컴파일러가 타입을 기억해 줍니다.

## 언어별 문법

| 언어 | 함수 | 클래스 | 조건 붙이기 |
|---|---|---|---|
| Kotlin | `fun <T> first(a: List<T>): T` | `class Box<T>(val value: T)` | `<T : Comparable<T>>` |
| Java | `static <T> T first(List<T> a)` | `class Box<T> { T value; }` | `<T extends Comparable<T>>` |
| Go | `func First[T any](a []T) T` | `type Box[T any] struct { Value T }` | `[T cmp.Ordered]` |
| Python | `def first[T](a: list[T]) -> T:` | `class Box[T]:` | `[T: (int, str)]` |
| TypeScript | `function first<T>(a: T[]): T` | `class Box<T> { value: T }` | `<T extends { id: number }>` |
| JavaScript | 필요 없음 (타입을 적지 않음) | 필요 없음 | 없음 |
| C | 매크로나 `void *`, `_Generic` | `void *`와 크기 | 없음 |
| C++ | `template <typename T> T first(…)` | `template <typename T> class Box` | `template <std::totally_ordered T>` |

## 안에서는 어떻게 동작하나

같은 문법처럼 보여도 만드는 방법이 다릅니다.

| 언어 | 방법 | 그래서 |
|---|---|---|
| Java, Kotlin | 검사만 하고 **타입을 지운다** | 실행할 때 `List<String>`인지 알 수 없다. Java는 `int`를 바로 담지 못한다 |
| C++ | 타입마다 **코드를 새로 만든다** | 빠르지만 컴파일이 느리고 실행 파일이 커진다 |
| Go | 모양이 비슷한 타입끼리 코드를 함께 쓴다 | 둘 사이의 절충 |
| TypeScript, Python | 실행할 때는 **아예 없다** | 검사 도구만 본다 |

## 읽기만 할 때와 넣기만 할 때

`List<Dog>`를 `List<Animal>` 자리에 넣을 수 있을까요? 읽기만 하면 괜찮지만, 넣을 수 있다면 고양이가 들어갈 수 있어 위험합니다.

| 언어 | 읽기만 (자식도 됨) | 넣기만 (부모도 됨) |
|---|---|---|
| Kotlin | `out T` | `in T` |
| Java | `? extends Animal` | `? super Dog` |

## 자주 하는 실수

- **Kotlin에서 실행할 때 타입을 알아야 하면 `inline`과 `reified`를 씁니다.** 그냥은 `x is T`를 쓸 수 없습니다.
- **Java에서 `List<Dog>`는 `List<Animal>`이 아닙니다.** 인자를 `List<? extends Animal>`로 받습니다.
- **Java에서 `new T()`나 `x instanceof T`는 쓸 수 없습니다.** 실행할 때 타입이 지워져 있기 때문입니다.
- **Go의 메서드에는 새 타입 인자를 붙일 수 없습니다.** 구조체의 것을 쓰거나 함수로 만듭니다.
- **Python은 타입이 틀려도 실행됩니다.** `mypy` 같은 검사 도구가 알려줍니다.
- **TypeScript에서 `T`의 속성을 쓰려면 조건이 필요합니다.** `<T extends { id: number }>`처럼 적습니다.
- **C의 매크로는 인자를 두 번 계산할 수 있습니다.** `MAX(i++, j)`처럼 쓰면 안 됩니다.
- **C++의 템플릿은 헤더에 본문까지 있어야 합니다.** 쓰는 곳에서 코드를 만들어야 하기 때문입니다.
