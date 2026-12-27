**리플렉션은 실행 중에 값의 타입과 필드를 들여다보는 기능입니다.** `encoding/json`이 처음 보는 구조체를 JSON으로 바꿀 수 있는 것도 이 덕분입니다.

## 언제 쓰나

- 어떤 구조체가 올지 모르는 도구를 만들 때: JSON 변환, 검사, 데이터베이스 연결
- 평소 코드에서는 거의 쓰지 않습니다. 인터페이스나 제네릭으로 되면 그쪽이 낫습니다.

## Type과 Value

| 얻는 것 | 부르기 | 알 수 있는 것 |
|---|---|---|
| `reflect.Type` | `reflect.TypeOf(x)` | 이름, 종류, 필드 이름, 태그 |
| `reflect.Value` | `reflect.ValueOf(x)` | 실제 값, 바꾸기 |

**이름과 종류는 다릅니다.** `type Age int`의 `Name()`은 `Age`이고 `Kind()`는 `int`입니다.

## 필드 돌기

```text
t := reflect.TypeOf(user)
v := reflect.ValueOf(user)
for i := range t.NumField() {
    t.Field(i).Name             이름
    t.Field(i).Tag.Get("json")  태그
    v.Field(i).Interface()      값 (any로)
}
```

## 값 바꾸기

`reflect.ValueOf(x)`는 복사본을 받으므로 바꿀 수 없습니다. **주소를 넘기고 `Elem()`으로 따라가야** 합니다. 소문자 필드는 그래도 바꿀 수 없습니다.

## 자주 하는 실수

- **포인터를 넘기고 바로 `NumField`를 부르면 멈춥니다.** `Kind()`가 `reflect.Pointer`면 `Elem()`을 먼저 부릅니다.
- **소문자 필드에 `Interface()`를 부르면 멈춥니다.** `IsExported()`로 확인합니다.
- **느립니다.** 보통 코드보다 수십 배 느릴 수 있습니다.
- **틀린 것을 컴파일러가 알려주지 않습니다.** 실행하다 멈춥니다.
