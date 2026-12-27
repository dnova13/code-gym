**`infer`는 타입의 한 부분을 꺼내 이름을 붙입니다.** 조건부 타입의 `extends` 뒤에서, 모르는 자리에 구멍을 뚫어 두고 그 자리에 온 타입을 받습니다.

## 모양

```text
type ElementOf<T> = T extends (infer E)[] ? E : never
                              └ 여기에 온 타입을 E라고 부르겠다

ElementOf<string[]>  →  string
```

정규식에서 괄호로 묶어 꺼내는 것과 비슷합니다.

## 자주 쓰는 모양

| 꺼내고 싶은 것 | 방법 |
|---|---|
| 함수의 결과 | `T extends (...args: never[]) => infer R ? R : never` |
| 함수의 인자들 | `T extends (...args: infer A) => unknown ? A : never` |
| Promise 안의 값 | `T extends Promise<infer V> ? V : T` |
| 튜플의 첫 값 | `T extends [infer H, ...unknown[]] ? H : never` |
| 튜플의 나머지 | `T extends [unknown, ...infer R] ? R : []` |

`ReturnType`, `Parameters`, `Awaited`가 모두 이렇게 만들어져 있습니다.

## 언제 쓰나

- 라이브러리가 **타입을 내보내지 않을 때** 함수에서 꺼내 쓸 때
- 함수를 감싸면서 인자와 결과의 타입을 그대로 물려줄 때

## 되풀이하기

조건부 타입은 자기 자신을 부를 수 있습니다. 그래서 튜플을 하나씩 처리하거나 겹친 `Promise`를 끝까지 벗길 수 있습니다.

## 자주 하는 실수

- **`infer`는 `extends` 뒤에서만 쓸 수 있습니다.** 이름도 `?` 뒤의 참인 쪽에서만 보입니다.
- **오버로드가 여러 개인 함수에서는 마지막 것만 꺼내집니다.**
- **이미 있는 도구를 다시 만들 필요는 없습니다.** `ReturnType<typeof f>`면 충분할 때가 많습니다.
