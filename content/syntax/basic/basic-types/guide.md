**언어가 처음부터 제공하는 값의 종류.** 정수, 실수, 참/거짓, 글자, 문자열이 기본입니다.

## 언제 신경 쓰나

- 큰 수를 다룰 때. 정수 타입마다 담을 수 있는 크기가 다릅니다.
- 돈처럼 정확해야 하는 소수를 다룰 때. 실수 타입은 오차가 있습니다.
- 두 값이 같은지 비교할 때. 타입에 따라 비교 방법이 다릅니다.

## 언어별 타입

| 언어 | 정수 | 큰 정수 | 실수 | 참/거짓 | 글자 / 문자열 |
|---|---|---|---|---|---|
| Kotlin | `Int` (32비트) | `Long` | `Double` | `Boolean` | `Char` / `String` |
| Java | `int` (32비트) | `long` | `double` | `boolean` | `char` / `String` |
| Go | `int` (보통 64비트) | `int64` | `float64` | `bool` | `rune` / `string` |
| Python | `int` (한계 없음) | `int` | `float` | `bool` | `str` 하나 |
| TypeScript | `number` | `bigint` | `number` | `boolean` | `string` 하나 |
| JavaScript | `number` | `BigInt` | `number` | `boolean` | `string` 하나 |
| C | `int` (보통 32비트) | `long long`, `int64_t` | `double` | `bool` (`<stdbool.h>`) | `char` / `char` 배열 |
| C++ | `int` (보통 32비트) | `long long`, `std::int64_t` | `double` | `bool` | `char` / `std::string` |

`int` 32비트에는 약 **±21억**까지 들어갑니다. 그보다 커질 수 있으면 64비트를 씁니다.

## 타입 확인하기

| 언어 | 문법 | 결과 |
|---|---|---|
| Kotlin | `x is String` | 참/거짓 |
| Java | `x instanceof String` | 참/거짓 |
| Go | `fmt.Printf("%T", x)` | 타입 이름 출력 |
| Python | `type(x)`, `isinstance(x, str)` | 타입, 참/거짓 |
| TypeScript, JavaScript | `typeof x` | `"string"` 같은 문자열 |
| C | `sizeof x` | 바이트 크기. 타입 이름은 알 수 없음 |
| C++ | `std::is_same_v<decltype(x), int>` | 컴파일할 때 참/거짓 |

## 자주 하는 실수

- **실수는 정확하지 않습니다.** `0.1 + 0.2`는 `0.3`이 아닙니다. 돈은 정수(원, 센트)로 계산하거나 십진수 타입을 씁니다.
- **Kotlin, Java, C, C++은 `int` 계산이 넘쳐도 알려주지 않습니다.** 결과를 `long`에 담아도 이미 늦습니다. 계산하기 전에 한쪽을 `long`으로 바꿉니다.
- **Java의 `Integer`를 `==`로 비교하면 안 됩니다.** 객체 주소를 비교해서 큰 수에서는 `false`가 나옵니다. `equals`를 씁니다.
- **Go의 `len("한글")`은 글자 수가 아니라 바이트 수입니다.** `6`이 나옵니다.
- **Go는 `int`와 `int64`도 서로 다른 타입입니다.** 섞어서 계산하려면 직접 바꿔야 합니다.
- **Python의 `bool`은 `int`의 한 종류입니다.** `True + 1`은 `2`입니다.
- **JavaScript, TypeScript의 `number`는 약 9천조까지만 정수가 정확합니다.** 그보다 크면 `BigInt`를 씁니다.
- **JavaScript, TypeScript의 `typeof null`은 `"object"`입니다.** 오래된 버그가 그대로 남은 것입니다.
- **C, C++에서 부호 있는 정수가 넘치면 결과를 보장하지 않습니다.** 넘칠 수 있으면 먼저 확인하거나 큰 타입을 씁니다.
