**프로그램끼리 데이터를 주고받을 때 쓰는 글자 형식.** 객체를 글자로 바꾸는 것을 직렬화, 글자에서 되돌리는 것을 역직렬화(파싱)라고 합니다.

## 모양

```json
{ "name": "kim", "age": 20, "tags": ["a", "b"], "active": true, "memo": null }
```

- 값은 여섯 가지뿐입니다. 문자열, 숫자, 참·거짓, `null`, 배열, 객체
- 이름과 문자열은 **큰따옴표만** 됩니다. 마지막 쉼표와 주석은 안 됩니다.
- 날짜 타입이 없습니다. 보통 `"2026-01-30T09:00:00Z"` 같은 문자열로 보냅니다.

## 언어별 도구

| 언어 | 글자로 | 글자에서 |
|---|---|---|
| Kotlin | 표준에 없음. `Json.encodeToString(x)` (kotlinx.serialization) | `Json.decodeFromString<User>(s)` |
| Java | 표준에 없음. `mapper.writeValueAsString(x)` (Jackson) | `mapper.readValue(s, User.class)` |
| Go | `json.Marshal(x)` | `json.Unmarshal(data, &x)` |
| Python | `json.dumps(x)` | `json.loads(s)` |
| TypeScript, JavaScript | `JSON.stringify(x)` | `JSON.parse(s)` |
| C | 표준에 없음. `cJSON_Print(x)` (cJSON) | `cJSON_Parse(s)` |
| C++ | 표준에 없음. `j.dump()` (nlohmann/json) | `json::parse(s)` |

표준에 없는 언어는 실제 일에서 위의 라이브러리를 씁니다. 여기서는 라이브러리 없이 **간단한 JSON을 직접 만들고 꺼내며** 형식을 익힙니다.

## 문자열 안의 특별한 글자

문자열 안의 글자 가운데 몇 가지는 앞에 `\`를 붙여야 합니다.

| 글자 | JSON 안에서 |
|---|---|
| `"` | `\"` |
| `\` | `\\` |
| 줄바꿈 | `\n` |
| 탭 | `\t` |

## 자주 하는 실수

- **글자를 이어 붙여 JSON을 만들면 따옴표 하나에 깨집니다.** 특별한 글자를 바꿔 줘야 합니다. 되도록 라이브러리에 맡깁니다.
- **밖에서 온 JSON은 믿을 수 없습니다.** 있어야 할 값이 없거나 종류가 다를 수 있으니 확인합니다.
- **아주 큰 정수는 문자열로 주고받습니다.** 자바스크립트는 약 9천조가 넘는 정수를 정확히 다루지 못합니다.
- **Kotlin에서 `kotlinx.serialization`을 쓰려면 클래스에 `@Serializable`이 필요합니다.**
- **Java의 Jackson은 기본 생성자나 `record`가 있어야 객체로 되돌릴 수 있습니다.**
- **Go에서는 대문자로 시작하는 필드만 JSON에 들어갑니다.** 이름은 `` `json:"name"` ``으로 정합니다.
- **Go에서 `any`로 받으면 숫자가 모두 `float64`입니다.**
- **Python의 `json.dumps`는 한글을 `\uac00`처럼 바꿉니다.** `ensure_ascii=False`를 주면 그대로 나옵니다.
- **Python에서 `str(d)`는 JSON이 아닙니다.** 작은따옴표와 `True`, `None`이 나옵니다.
- **JavaScript, TypeScript의 `JSON.stringify`는 함수와 `undefined`를 빼고, `Map`과 `Set`은 `{}`로 만듭니다.**
- **TypeScript의 `JSON.parse`는 `any`를 돌려줍니다.** `as User`는 믿겠다는 표시일 뿐 검사하지 않습니다.
- **C와 C++에서는 만든 글자가 배열을 넘지 않는지 확인합니다.** C에서는 `snprintf`를 씁니다.
