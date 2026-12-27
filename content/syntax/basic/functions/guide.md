**이름을 붙여 두고 다시 부를 수 있는 코드 묶음.** 값을 받아서(인자) 결과를 돌려줍니다(반환).

## 기본 모양: 두 수 더하기

| 언어 | 문법 | 반환값이 없을 때 |
|---|---|---|
| Kotlin | `fun add(a: Int, b: Int): Int { return a + b }` | 타입을 안 적음 (`Unit`) |
| Java | `static int add(int a, int b) { return a + b; }` | `void` |
| Go | `func add(a, b int) int { return a + b }` | 타입을 안 적음 |
| Python | `def add(a: int, b: int) -> int:` | `None`을 돌려줌 |
| TypeScript | `function add(a: number, b: number): number { }` | `void` |
| JavaScript | `function add(a, b) { return a + b; }` | `undefined`를 돌려줌 |
| C | `int add(int a, int b) { return a + b; }` | `void` |
| C++ | `int add(int a, int b) { return a + b; }` | `void` |

Kotlin은 식 하나면 `fun add(a: Int, b: Int) = a + b`로 줄일 수 있습니다.

## 기본값, 이름으로 넘기기, 개수 제한 없이 받기

| 언어 | 기본값 | 이름으로 넘기기 | 여러 개 받기 |
|---|---|---|---|
| Kotlin | `fun f(n: Int = 10)` | `f(n = 3)` | `vararg nums: Int` |
| Java | **없음**. 같은 이름의 메서드를 하나 더 만듦 | 없음 | `int... nums` |
| Go | **없음** | 없음 | `nums ...int` |
| Python | `def f(n=10):` | `f(n=3)` | `*nums`, `**options` |
| TypeScript | `function f(n = 10)`, 없어도 되면 `n?: number` | 객체로 받음 | `...nums: number[]` |
| JavaScript | `function f(n = 10)` | 객체로 받음 | `...nums` |
| C | **없음** | 없음 | `...` (거의 안 씀) |
| C++ | `int f(int n = 10)` | 없음 | `std::initializer_list` 또는 템플릿 |

## 여러 값 돌려주기

| 언어 | 방법 |
|---|---|
| Kotlin | `Pair`나 데이터 클래스. `val (a, b) = f()` |
| Java | `record`를 만들어 반환 |
| Go | `func f() (int, error)`. `a, err := f()` |
| Python | `return a, b`. `a, b = f()` |
| TypeScript, JavaScript | 배열이나 객체. `const { a, b } = f()` |
| C | 포인터 인자에 적어 주거나 구조체 반환 |
| C++ | 구조체나 `std::pair`. `auto [a, b] = f();` |

## 자주 하는 실수

- **Python의 기본값에 리스트를 쓰면 안 됩니다.** 함수를 만들 때 한 번만 생겨서 모든 호출이 같은 리스트를 씁니다. `None`을 쓰고 안에서 만듭니다.
- **Python, JavaScript에서 `return`을 빼먹어도 에러가 없습니다.** 조용히 `None`이나 `undefined`가 나옵니다.
- **JavaScript는 인자 개수가 달라도 부를 수 있습니다.** 모자란 값은 `undefined`가 됩니다.
- **TypeScript의 `n?: number`는 `number | undefined`입니다.** 쓰기 전에 확인해야 합니다.
- **Go는 돌려받은 값을 모두 받아야 합니다.** 필요 없으면 `_`로 버립니다.
- **Kotlin에서 `fun f() = { … }`는 람다를 돌려주는 함수입니다.** `=`와 `{ }`를 함께 쓰지 않습니다.
- **Java에서 인자에 다른 값을 대입해도 부른 쪽은 그대로입니다.** 다만 넘긴 객체의 내용을 바꾸면 부른 쪽에도 보입니다.
- **C는 함수를 쓰기 전에 선언해야 합니다.** 아래에 정의하려면 위에 원형(`int add(int, int);`)을 적습니다.
- **C, C++은 값을 복사해서 넘깁니다.** 원래 값을 바꾸려면 포인터(C)나 참조(C++)로 받습니다.
