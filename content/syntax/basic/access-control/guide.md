**밖에서 볼 수 있는 것과 볼 수 없는 것을 나누는 문법.** 안쪽을 감춰 두면 나중에 마음 놓고 고칠 수 있습니다.

## 언제 쓰나

- 잔액처럼 아무나 바꾸면 안 되는 값을 지킬 때
- 다른 사람이 쓸 부분만 보여주고 나머지는 자유롭게 고치고 싶을 때

기본은 **모두 감추고, 필요한 것만 여는 것**입니다.

## 언어별 단계

| 언어 | 클래스 안에서만 | 자식까지 | 같은 묶음까지 | 어디서나 |
|---|---|---|---|---|
| Kotlin | `private` | `protected` | `internal` (같은 모듈) | `public` (기본) |
| Java | `private` | `protected` (같은 패키지도 됨) | 안 적으면 같은 패키지 | `public` |
| Go | 없음 | 없음 | 소문자로 시작 (같은 패키지) | **대문자로 시작** |
| Python | `__name` (이름이 바뀜) | `_name` (약속) | `_name` (약속) | 그냥 이름 |
| TypeScript | `private`, `#name` | `protected` | `export` 안 하면 파일 안 | `public` (기본) |
| JavaScript | `#name` | 없음 | `export` 안 하면 파일 안 | 그냥 이름 |
| C | 없음 | 없음 | `static` (같은 파일) | 헤더에 적음 |
| C++ | `private` (class의 기본) | `protected` | `friend` | `public` (struct의 기본) |

## 읽기만 열어 주기

| 언어 | 방법 |
|---|---|
| Kotlin | `var count = 0` 아래에 `private set` |
| Java | `private int count;`와 `public int getCount()` |
| Go | 소문자 필드와 `func (c Counter) Count() int` |
| Python | `@property` |
| TypeScript, JavaScript | `get count() { … }` |
| C | 헤더에는 이름만 적고(`typedef struct Counter Counter;`) 읽는 함수를 제공 |
| C++ | `int count() const { return count_; }` |

## 자주 하는 실수

- **Kotlin은 아무것도 안 적으면 `public`입니다.** Java와 다릅니다.
- **Java에서 아무것도 안 적은 것은 `public`이 아닙니다.** 같은 패키지에서만 보입니다.
- **Java에서 `private` 리스트를 그대로 돌려주면 밖에서 바꿀 수 있습니다.** `List.copyOf`로 복사해서 줍니다.
- **Go의 접근 단위는 구조체가 아니라 패키지입니다.** 같은 패키지에서는 소문자 필드도 바꿀 수 있습니다.
- **Go에서 소문자 필드는 JSON으로 바꿀 때 빠집니다.** `encoding/json`이 볼 수 없기 때문입니다.
- **Python의 `_name`은 막지 않습니다.** "건드리지 마세요"라는 표시일 뿐입니다.
- **TypeScript의 `private`은 컴파일할 때만 막습니다.** 실행할 때도 막으려면 `#`을 씁니다.
- **JavaScript의 `#name`은 클래스 안에서 미리 선언해야 합니다.**
- **C에서 `static`이 없는 함수는 다른 파일에서도 보입니다.** 이름이 겹치면 연결할 때 에러가 납니다.
- **C++의 `struct`와 `class`는 기본 공개 범위만 다릅니다.**
