**같은 일을 여러 번 하는 것.** 횟수나 목록이 정해져 있으면 `for`, 언제 끝날지 모르면 `while`을 씁니다.

## 숫자만큼 반복 (0부터 4까지)

| 언어 | 문법 | 거꾸로 (4부터 0까지) |
|---|---|---|
| Kotlin | `for (i in 0 until 5)` 또는 `0..4` | `for (i in 4 downTo 0)` |
| Java | `for (int i = 0; i < 5; i++)` | `for (int i = 4; i >= 0; i--)` |
| Go | `for i := range 5` 또는 `for i := 0; i < 5; i++` | `for i := 4; i >= 0; i--` |
| Python | `for i in range(5):` | `for i in range(4, -1, -1):` |
| TypeScript, JavaScript | `for (let i = 0; i < 5; i++)` | `for (let i = 4; i >= 0; i--)` |
| C | `for (int i = 0; i < 5; i++)` | `for (int i = 4; i >= 0; i--)` |
| C++ | `for (int i = 0; i < 5; i++)` | `for (int i = 4; i >= 0; i--)` |

## 목록 돌기

| 언어 | 값만 | 번호와 값 | 맵의 키와 값 |
|---|---|---|---|
| Kotlin | `for (x in list)` | `for ((i, x) in list.withIndex())` | `for ((k, v) in map)` |
| Java | `for (var x : list)` | 번호로 돌며 `list.get(i)` | `for (var e : map.entrySet())` |
| Go | `for _, x := range list` | `for i, x := range list` | `for k, v := range m` |
| Python | `for x in items:` | `for i, x in enumerate(items):` | `for k, v in d.items():` |
| TypeScript, JavaScript | `for (const x of list)` | `for (const [i, x] of list.entries())` | `for (const [k, v] of map)` |
| C | 번호로 돌며 `arr[i]` | 번호로 돌며 `arr[i]` | 맵이 없음 |
| C++ | `for (const auto& x : list)` | 번호로 돌며 `list[i]` | `for (const auto& [k, v] : map)` |

## 조건으로 반복

| 언어 | 조건이 참인 동안 | 일단 한 번 하고 검사 | 끝없이 |
|---|---|---|---|
| Kotlin, Java, TypeScript, JavaScript, C, C++ | `while (조건) { }` | `do { } while (조건)` | `while (true) { }` |
| Go | `for 조건 { }` | 없음 | `for { }` |
| Python | `while 조건:` | 없음 | `while True:` |

`break`는 반복을 끝내고, `continue`는 이번 차례만 건너뜁니다.

## 바깥 반복까지 끝내기

| 언어 | 문법 |
|---|---|
| Kotlin | `outer@ for (…) { … break@outer }` |
| Java, Go, TypeScript, JavaScript | `outer: for … { … break outer }` |
| Python, C, C++ | 없음. 함수로 빼서 `return` (C, C++은 `goto`도 가능) |

## 자주 하는 실수

- **JavaScript, TypeScript의 `for...in`은 배열에 쓰지 않습니다.** 값이 아니라 번호를 문자열로 줍니다. `for...of`를 씁니다.
- **Kotlin의 `0..5`는 5까지 포함합니다.** 여섯 번 돕니다. 끝을 빼려면 `0 until 5`나 `0..<5`를 씁니다.
- **Python의 `range(5)`는 4까지입니다.**
- **Java, Kotlin에서 목록을 돌면서 지우면 예외가 납니다.** `removeIf`나 `removeAll { }`을 씁니다.
- **Python에서 리스트를 돌면서 지우면 한 칸씩 건너뜁니다.** 새 리스트를 만듭니다.
- **Go의 `for i := range list`는 값이 아니라 번호를 줍니다.** 값만 필요하면 `for _, x := range list`입니다.
- **Go의 `range`가 주는 값은 복사본입니다.** 바꾸려면 `list[i] = …`로 씁니다.
- **C++의 `for (auto x : list)`는 값을 복사합니다.** 내용을 바꾸려면 `auto&`, 읽기만 하면 `const auto&`를 씁니다.
- **C에서 배열은 자기 길이를 모릅니다.** `i <= n`처럼 한 칸 더 가면 남의 메모리를 읽습니다.
