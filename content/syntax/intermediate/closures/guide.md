**바깥 변수를 기억하는 함수.** 함수를 만든 곳이 이미 끝났어도 그때의 변수를 계속 쓸 수 있습니다.

## 언제 쓰나

- 설정을 기억하는 함수를 만들 때: `할인하기(10%)` → 가격을 넣으면 할인해 주는 함수
- 감춰진 상태가 필요할 때: 부를 때마다 1씩 커지는 카운터
- 나중에 실행할 함수에 지금 값을 넘길 때: 버튼 클릭, 타이머

## 언어별 문법

| 언어 | 만들기 | 바깥 변수를 바꾸기 |
|---|---|---|
| Kotlin | `{ n: Int -> n + base }` | 됨 |
| Java | `n -> n + base` | **안 됨.** 한 번만 대입한 변수만 쓸 수 있음 |
| Go | `func(n int) int { return n + base }` | 됨 |
| Python | `lambda n: n + base`, 안쪽 `def` | `nonlocal base`를 적어야 함 |
| TypeScript, JavaScript | `(n) => n + base` | 됨 |
| C | **없음.** 함수와 값을 함께 넘김 | 포인터로 넘기면 됨 |
| C++ | `[base](int n) { return n + base; }` | `[&base]`로 참조하거나 `mutable` |

## 값이 아니라 변수를 기억합니다

대부분의 언어는 그 순간의 값이 아니라 **변수 자체**를 기억합니다. 나중에 변수가 바뀌면 함수가 보는 값도 바뀝니다.

```steps
- { cells: ["count = 0"], text: "createCounter()가 count를 만들고 함수 하나를 돌려줍니다." }
- { cells: ["count = 1"], active: [0], text: "createCounter()는 끝났지만 count는 사라지지 않습니다. 돌려준 함수가 붙잡고 있습니다." }
- { cells: ["count = 2"], active: [0], text: "부를 때마다 같은 count를 씁니다." }
- { cells: ["count = 2", "count = 0"], active: [1], text: "createCounter()를 다시 부르면 새 count가 생깁니다. 서로 섞이지 않습니다." }
```

C++만 다릅니다. `[count]`는 값을 복사하고 `[&count]`는 변수를 가리킵니다. 무엇을 기억할지 직접 고릅니다.

## 자주 하는 실수

- **Kotlin의 람다는 안에서 `return`을 쓰면 바깥 함수까지 끝날 수 있습니다.** `return@forEach`처럼 이름표를 붙입니다.
- **Java의 람다 안에서는 바깥 변수를 바꿀 수 없습니다.** 배열이나 `AtomicInteger`에 담습니다.
- **Go 1.22 이전에는 반복문의 변수를 모두 함께 기억했습니다.** 지금은 돌 때마다 새 변수입니다.
- **Python의 반복문에서 만든 람다는 모두 마지막 값을 봅니다.** `lambda i=i: i`처럼 기본값으로 붙잡습니다.
- **Python에서 `nonlocal` 없이 대입하면 새 지역 변수가 됩니다.**
- **JavaScript, TypeScript에서 `var`로 돌면 모두 마지막 값을 봅니다.** `let`을 씁니다.
- **C에서는 함수 포인터와 함께 `void *` 하나를 넘겨 값을 전합니다.**
- **C++에서 `[&]`로 붙잡은 지역 변수는 함수가 끝나면 사라집니다.** 오래 쓸 함수는 `[=]`나 이름을 적어 복사합니다.
