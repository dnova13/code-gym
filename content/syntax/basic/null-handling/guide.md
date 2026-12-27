**값이 없는 상태를 다루는 것.** 없는 값을 있는 줄 알고 쓰면 프로그램이 멈춥니다. 그래서 언어마다 막는 방법을 마련해 두었습니다.

## 없음을 나타내는 방법

| 언어 | 없음 | 없을 수 있다고 적기 | 없는 값을 쓰면 |
|---|---|---|---|
| Kotlin | `null` | `String?` | 확인 전에는 컴파일되지 않음 |
| Java | `null` | 구분 없음. 반환값은 `Optional<String>` | `NullPointerException` |
| Go | `nil` (포인터, 맵, 슬라이스 등) | 포인터 `*string`이나 `값, ok` | 프로그램이 멈춤(panic) |
| Python | `None` | `str \| None` | `AttributeError`, `TypeError` |
| TypeScript | `null`, `undefined` | `string \| null`, 속성은 `name?: string` | 확인 전에는 컴파일되지 않음 |
| JavaScript | `null`, `undefined` | 구분 없음 | `TypeError` |
| C | `NULL` (포인터) | 구분 없음. 주석이나 이름으로 알림 | 프로그램이 죽음 |
| C++ | `nullptr`, `std::nullopt` | `std::optional<std::string>` | 결과를 보장하지 않음 |

## 자주 쓰는 처리

| 언어 | 없으면 기본값 | 있을 때만 이어서 |
|---|---|---|
| Kotlin | `name ?: "손님"` | `user?.address?.city` |
| Java | `Objects.requireNonNullElse(name, "손님")`, `opt.orElse("손님")` | `opt.map(User::city)` |
| Go | `if name == nil { … }` | `if`로 하나씩 확인 |
| Python | `name if name is not None else "손님"` | `if user is not None:` |
| TypeScript, JavaScript | `name ?? "손님"` | `user?.address?.city` |
| C | `name ? name : "손님"` | `if`로 하나씩 확인 |
| C++ | `opt.value_or("손님")` | `if (opt) { … }` |

## 자주 하는 실수

- **Kotlin의 `!!`는 검사를 끄는 것입니다.** 없으면 바로 예외가 납니다. `?:`나 `?.let`을 먼저 떠올립니다.
- **Java의 `Optional`은 반환값에 씁니다.** 필드나 인자에는 쓰지 않습니다. 확인 없이 `get()`을 부르면 `null`과 다를 바 없습니다.
- **Go에서 `nil` 포인터의 필드를 읽으면 멈춥니다.** 에러를 확인하기 전에 결과를 쓰지 않습니다.
- **Python에서 `None`은 `== None`이 아니라 `is None`으로 확인합니다.**
- **Python의 `name or "손님"`은 빈 문자열과 0도 바꿔 버립니다.**
- **JavaScript, TypeScript의 `||`도 0과 빈 문자열을 없는 값으로 봅니다.** `??`는 `null`과 `undefined`만 봅니다.
- **TypeScript의 `!`는 값을 확인하지 않습니다.** 컴파일러의 입을 막을 뿐입니다.
- **C에서 `malloc`, `fopen`, `strchr` 같은 함수는 실패하면 `NULL`을 돌려줍니다.** 쓰기 전에 확인합니다.
- **C++의 `optional`을 확인 없이 `*opt`로 꺼내면 안 됩니다.** `value()`는 없을 때 예외를 던집니다.
