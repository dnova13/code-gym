**값을 담는 것이 전부인 클래스.** 비교, 출력, 복사처럼 매번 똑같이 쓰던 코드를 언어가 대신 만들어 줍니다.

## 언제 쓰나

- 좌표, 돈, 주소처럼 **내용이 같으면 같은 것**으로 보고 싶을 때
- 함수에서 여러 값을 묶어 돌려줄 때
- 맵의 키로 쓸 때

## 언어별 문법

| 언어 | 정의 | 같은지 비교 | 일부만 바꾼 복사 |
|---|---|---|---|
| Kotlin | `data class P(val x: Int, val y: Int)` | `a == b` | `a.copy(x = 5)` |
| Java | `record P(int x, int y) {}` | `a.equals(b)` | `new P(5, a.y())` |
| Go | `type P struct { X, Y int }` | `a == b` | `b := a; b.X = 5` |
| Python | `@dataclass(frozen=True)` / `class P:` | `a == b` | `replace(a, x=5)` |
| TypeScript | `type P = { readonly x: number }` | 직접 비교 | `{ ...a, x: 5 }` |
| JavaScript | `{ x: 1, y: 2 }` | 직접 비교 | `{ ...a, x: 5 }` |
| C | `struct` | 칸마다 비교 | `P b = a; b.x = 5;` |
| C++ | `struct P { int x, y; bool operator==(const P&) const = default; };` | `a == b` | `P b = a; b.x = 5;` |

## 분해해서 꺼내기

| 언어 | 방법 |
|---|---|
| Kotlin | `val (x, y) = p` (**순서**대로) |
| Java | `if (o instanceof P(int x, int y))` |
| Go | `x, y := p.X, p.Y` |
| Python | `x, y = astuple(p)`, 또는 `NamedTuple` |
| TypeScript, JavaScript | `const { x, y } = p` (**이름**으로) |
| C | `p.x`, `p.y`를 하나씩 |
| C++ | `auto [x, y] = p;` (**순서**대로) |

## 안에서는 어떻게 동작하나

맵의 키로 쓰려면 두 가지가 맞아야 합니다. **같은 값이면 해시도 같아야** 하고, **넣은 뒤에 값이 바뀌지 않아야** 합니다. 맵은 해시로 칸을 정하므로, 넣은 뒤에 값이 바뀌면 다른 칸을 찾게 되어 있던 것도 못 찾습니다.

```steps
- { cells: ["", "", "P(1,2)", ""], active: [2], text: "P(1,2)의 해시로 2번 칸이 정해져 거기에 넣습니다." }
- { cells: ["", "", "P(9,2)", ""], active: [2], text: "키의 x를 9로 바꿨습니다. 자리는 그대로인데 해시는 달라졌습니다." }
- { cells: ["", "", "P(9,2)", ""], active: [0], text: "P(9,2)를 찾으면 0번 칸을 봅니다. 분명히 넣었는데 없습니다." }
```

그래서 값을 담는 클래스는 바꿀 수 없게(`val`, `final`, `frozen`) 만드는 것이 기본입니다.

## 자주 하는 실수

- **Kotlin의 `copy`는 얕은 복사입니다.** 안에 든 리스트는 함께 씁니다.
- **Kotlin에서 생성자 밖에 적은 속성은 비교와 `toString`에 들어가지 않습니다.**
- **Java의 `record`는 배열을 내용으로 비교하지 않습니다.** 리스트로 담습니다.
- **Go의 구조체에 슬라이스나 맵이 들어 있으면 `==`를 쓸 수 없습니다.** 컴파일되지 않습니다.
- **Python의 `@dataclass`에서 기본값으로 `[]`를 쓸 수 없습니다.** `field(default_factory=list)`로 적습니다.
- **Python의 `@dataclass`는 `frozen=True`가 없으면 딕셔너리의 키로 쓸 수 없습니다.**
- **JavaScript, TypeScript에서 `{ x: 1 } === { x: 1 }`은 거짓입니다.** 객체는 주소를 비교합니다.
- **TypeScript의 `readonly`는 한 겹만 막습니다.** 안쪽 객체는 바꿀 수 있습니다.
- **C에서 구조체는 `==`로 비교할 수 없습니다.** `memcmp`도 칸 사이의 빈 곳 때문에 틀릴 수 있습니다.
- **C++의 기본 비교는 C++20부터 직접 `= default`로 켜야 합니다.**
