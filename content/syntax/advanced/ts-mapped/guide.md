**기존 타입의 속성을 하나씩 돌면서 새 타입을 만드는 것.** 배열의 `map`을 타입에 하는 것과 같습니다.

## 동작 원리

```text
type User = { id: number; name: string }

type Flags<T> = { [K in keyof T]: boolean }
                   │    └ "id" | "name"     속성 이름들
                   └ 하나씩 꺼내서

Flags<User> = { id: boolean; name: boolean }
```

- `keyof T`: T의 속성 이름을 유니온으로 모은 것
- `K in ...`: 하나씩 꺼내는 반복
- `T[K]`: 원래 속성의 타입

## 표시 붙이고 떼기

| 쓰기 | 뜻 |
|---|---|
| `[K in keyof T]?: T[K]` | 모두 선택 속성으로 (`Partial`) |
| `[K in keyof T]-?: T[K]` | 모두 필수로 (`Required`) |
| `readonly [K in keyof T]: T[K]` | 모두 읽기 전용으로 (`Readonly`) |
| `-readonly [K in keyof T]: T[K]` | 읽기 전용 떼기 |

## 이름 바꾸기

`as`로 속성 이름을 바꾸거나, `never`로 만들어 뺄 수 있습니다.

```typescript run
type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

const user: Getters<{ name: string }> = { getName: () => "모카" };
console.log(user.getName());
```

## 자주 하는 실수

- **`interface` 안에서는 쓸 수 없습니다.** `type`으로만 만듭니다.
- **안쪽 객체까지 바뀌지 않습니다.** `Readonly<T>`는 첫 단계만 읽기 전용입니다.
- **실행할 때는 사라집니다.** `Readonly`여도 JavaScript에서는 값을 바꿀 수 있습니다. 실제로 막으려면 `Object.freeze`를 씁니다.
