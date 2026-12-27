**문자열 모양도 타입으로 적을 수 있습니다.** 백틱 안에 타입을 끼워 넣어 `` `/${string}` `` 처럼 "슬래시로 시작하는 문자열"을 표현합니다.

## 언제 쓰나

- 정해진 모양의 글자만 받고 싶을 때: 주소, 색, 단위가 붙은 크기
- 속성 이름에서 새 이름을 만들 때: `name` → `onNameChange`
- 문자열에서 한 부분을 꺼낼 때: `/users/:id` → `id`

## 유니언을 넣으면 모든 조합이 나옵니다

```text
type Size = "sm" | "lg"
type Color = "red" | "blue"
type Class = `${Color}-${Size}`
      →  "red-sm" | "red-lg" | "blue-sm" | "blue-lg"
```

## 함께 쓰는 도구

| 도구 | 결과 |
|---|---|
| `Uppercase<"ab">` | `"AB"` |
| `Lowercase<"AB">` | `"ab"` |
| `Capitalize<"name">` | `"Name"` |
| `Uncapitalize<"Name">` | `"name"` |

`infer`와 함께 쓰면 문자열을 잘라 꺼낼 수 있습니다.

```text
type Param<P> = P extends `${string}:${infer Name}` ? Name : never
Param<"/users/:id">  →  "id"
```

## 자주 하는 실수

- **타입은 실행할 때 사라집니다.** 사용자가 넣은 글자가 맞는지는 코드로 따로 검사해야 합니다.
- **조합이 너무 많으면 컴파일이 느려집니다.** 수만 개가 넘으면 에러가 납니다.
- **그냥 `string` 변수는 넣을 수 없습니다.** 확인한 뒤 좁혀야 합니다. `value is Path`를 돌려주는 함수를 만듭니다.
- **맵드 타입의 키에는 `string & K`가 필요할 때가 있습니다.** 키가 숫자나 심벌일 수도 있기 때문입니다.
