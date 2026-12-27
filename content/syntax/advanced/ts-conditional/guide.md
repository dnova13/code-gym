**조건부 타입은 타입으로 쓰는 `if`입니다.** `T extends U ? X : Y`는 `T`를 `U` 자리에 넣을 수 있으면 `X`, 아니면 `Y`가 됩니다.

## 언제 쓰나

- 받은 타입에 따라 돌려주는 타입이 달라질 때
- 유니언에서 몇 개만 골라내거나 뺄 때
- `Exclude`, `Extract`, `NonNullable`이 모두 한 줄짜리 조건부 타입입니다

## 유니언은 하나씩 나눠서 계산합니다

`T`가 유니언이면 **하나씩 따로 계산한 뒤 다시 합칩니다.** 이것을 분배라고 합니다.

```steps
- { cells: ["string", "number", "null"], active: [0, 1, 2], text: "Exclude<string | number | null, null>을 계산합니다. T extends null ? never : T" }
- { cells: ["string", "number", "never"], active: [2], done: [0, 1], text: "하나씩 계산합니다. string과 number는 남고, null은 never가 됩니다." }
- { cells: ["string", "number"], done: [0, 1], text: "다시 합치면 never는 사라집니다. 결과는 string | number" }
```

나누고 싶지 않으면 양쪽을 대괄호로 감쌉니다.

| 타입 | `string \| number`를 넣으면 |
|---|---|
| `T extends string ? "글" : "아님"` | `"글" \| "아님"` |
| `[T] extends [string] ? "글" : "아님"` | `"아님"` |

## 자주 하는 실수

- **`never`를 넣으면 결과도 `never`입니다.** 비어 있는 유니언이라 계산할 것이 없습니다. `[T] extends [never]`로 확인합니다.
- **함수 안에서 `T`는 아직 정해지지 않았습니다.** 그래서 조건부 타입을 돌려주는 함수는 본문에서 에러가 나기 쉽습니다. 함수 오버로드가 더 간단할 때가 많습니다.
- **너무 겹치면 아무도 못 읽습니다.** 두 단계가 넘으면 이름을 붙여 나눕니다.
