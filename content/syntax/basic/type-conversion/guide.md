**값을 다른 타입으로 바꾸는 것.** 예를 들어 문자열 `"42"`를 숫자 `42`로 바꿉니다.

## 언제 쓰나

- 사용자 입력, 파일, API에서 받은 문자열을 계산에 쓸 때
- 정수 나눗셈 대신 소수점까지 구할 때
- 여러 타입이 들어올 수 있는 값을 실제 타입으로 꺼낼 때

## 문자열 → 정수

| 언어 | 문법 | 숫자가 아닌 `"abc"`를 넣으면 |
|---|---|---|
| Kotlin | `"42".toInt()` | 예외 발생. `toIntOrNull()`은 `null` |
| Java | `Integer.parseInt("42")` | 예외 발생 |
| Go | `n, err := strconv.Atoi("42")` | `err`에 에러가 담김 |
| Python | `int("42")` | 예외 발생 |
| TypeScript, JavaScript | `Number("42")` | `NaN` |
| C | `strtol("42", &end, 10)` | `0`을 반환하므로 `end`로 확인 |
| C++ | `std::stoi("42")` | 예외 발생 |

## 정수 → 문자열, 정수 → 실수

| 언어 | 정수 → 문자열 | 정수 → 실수 |
|---|---|---|
| Kotlin | `n.toString()` | `n.toDouble()` |
| Java | `String.valueOf(n)` | `(double) n` |
| Go | `strconv.Itoa(n)` | `float64(n)` |
| Python | `str(n)` | `float(n)` |
| TypeScript, JavaScript | `String(n)` | 숫자 타입이 하나라 필요 없음 |
| C | `snprintf(buf, sizeof buf, "%d", n)` | `(double)n` |
| C++ | `std::to_string(n)` | `static_cast<double>(n)` |

## 자주 하는 실수

- **Kotlin, Go는 숫자 타입도 자동으로 안 바뀝니다.** `Int`를 `Double` 변수에 바로 넣으면 컴파일 에러입니다.
- **Go의 `string(65)`는 `"65"`가 아니라 `"A"`입니다.** 문자 코드로 해석합니다.
- **TypeScript의 `as`는 값을 바꾸지 않습니다.** 타입 검사기에게 알려줄 뿐이고, 실행할 때는 사라집니다.
- **JavaScript의 `Number("")`는 `NaN`이 아니라 `0`입니다.**
- **Python의 `bool("False")`는 `True`입니다.** 비어 있지 않은 문자열은 모두 참입니다.
- **Java, C, C++의 `7 / 2`는 `3`입니다.** 한쪽을 먼저 실수로 바꿔야 `3.5`가 됩니다.
