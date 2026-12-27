**조건에 따라 다른 코드를 실행하는 것.** 갈래가 둘이면 `if`, 한 값을 여러 경우와 비교하면 `switch`나 `when`이 읽기 쉽습니다.

## if

| 언어 | 문법 | 특징 |
|---|---|---|
| Kotlin | `if (a > b) { } else if (…) { } else { }` | `if`가 값을 돌려줌 |
| Java | `if (a > b) { } else if (…) { } else { }` | 조건은 `boolean`만 |
| Go | `if a > b { } else if … { } else { }` | 괄호 없음, 중괄호 필수. `if v := f(); v > 0 { }` 가능 |
| Python | `if a > b:` / `elif …:` / `else:` | 들여쓰기로 구분 |
| TypeScript, JavaScript | `if (a > b) { } else if (…) { } else { }` | 어떤 값이든 조건이 됨 |
| C | `if (a > b) { } else if (…) { } else { }` | 0만 거짓 |
| C++ | `if (a > b) { } else if (…) { } else { }` | `if (auto v = f(); v > 0)` 가능 |

## 여러 경우로 나누기

| 언어 | 문법 | 아래로 흘러내림 |
|---|---|---|
| Kotlin | `when (x) { 1, 2 -> a; else -> b }` | 없음. 값을 돌려줌 |
| Java | `switch (x) { case 1, 2 -> a; default -> b; }` | 화살표를 쓰면 없음 |
| Go | `switch x { case 1, 2: … default: … }` | 없음. `break` 필요 없음 |
| Python | `match x:` / `case 1 \| 2:` / `case _:` | 없음 |
| TypeScript, JavaScript | `switch (x) { case 1: …; break; default: … }` | **있음**. `break` 필요 |
| C | `switch (x) { case 1: …; break; default: … }` | **있음**. 정수와 글자만 |
| C++ | `switch (x) { case 1: …; break; default: … }` | **있음**. 정수, 글자, enum만 |

## 거짓으로 치는 값

| 언어 | 거짓 |
|---|---|
| Kotlin, Java, Go | `false`만. 다른 값은 조건에 쓸 수 없음 |
| Python | `False`, `None`, `0`, `""`, 빈 리스트와 딕셔너리 |
| JavaScript, TypeScript | `false`, `null`, `undefined`, `0`, `NaN`, `""`. **빈 배열은 참** |
| C, C++ | `0`, 널 포인터 |

## 먼저 빠져나오기

조건이 겹겹이 쌓이면 읽기 어렵습니다. **안 되는 경우를 먼저 처리하고 돌아가면** 들여쓰기가 줄어듭니다.

```text
if (사용자가 있으면) {            if (사용자가 없으면) return
    if (권한이 있으면) {          if (권한이 없으면) return
        일하기                   일하기
    }
}
```

## 자주 하는 실수

- **JavaScript, TypeScript, C, C++의 `switch`에서 `break`를 빼먹으면 다음 경우까지 실행됩니다.**
- **Java의 옛 문법 `case 1:`도 `break`가 필요합니다.** `case 1 ->`를 쓰면 안전합니다.
- **조건의 순서가 중요합니다.** `score >= 60`을 `score >= 90`보다 먼저 검사하면 90점도 앞에서 걸립니다.
- **Python의 `if items:`는 `None`과 빈 리스트를 구분하지 않습니다.** 구분하려면 `if items is None:`을 씁니다.
- **JavaScript, TypeScript의 빈 배열은 참입니다.** `if (list.length > 0)`으로 확인합니다.
- **Go의 `else`는 `}`와 같은 줄에 있어야 합니다.**
- **Kotlin의 `when`을 값으로 쓰면 모든 경우를 다뤄야 합니다.** 남는 경우가 있으면 `else`가 필요합니다.
- **C, C++은 문자열을 `switch`로 비교할 수 없습니다.** `if`와 비교 함수를 씁니다.
