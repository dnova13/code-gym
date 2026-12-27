**Proxy는 객체를 감싸 읽기, 쓰기, 지우기를 가로챕니다.** 쓰는 쪽은 보통 객체처럼 쓰지만 그 사이에 원하는 코드를 끼워 넣을 수 있습니다.

## 언제 쓰나

- 값이 바뀌면 화면을 고칠 때 (Vue 3의 반응형이 이 방식입니다)
- 잘못된 값을 막거나, 없는 속성을 읽으면 에러를 내고 싶을 때
- 평소 코드에서는 드뭅니다. 속성이 정해져 있으면 `get`, `set`으로 충분합니다.

## 가로챌 수 있는 것

| 함수 | 불리는 때 |
|---|---|
| `get(target, key, receiver)` | `obj.name` |
| `set(target, key, value, receiver)` | `obj.name = 1` |
| `has(target, key)` | `"name" in obj` |
| `deleteProperty(target, key)` | `delete obj.name` |
| `ownKeys(target)` | `Object.keys(obj)` |
| `apply(target, thisArg, args)` | 함수를 부를 때 |

## Reflect와 짝을 이룹니다

`Reflect.get`, `Reflect.set`은 원래 하려던 일을 그대로 합니다. 가로채서 할 일을 한 뒤 `Reflect`로 넘기는 것이 기본 모양입니다.

```text
set(target, key, value, receiver) {
  console.log(key, value);                             내 일
  return Reflect.set(target, key, value, receiver);    원래 일
}
```

## 자주 하는 실수

- **`set`에서 참을 돌려주지 않으면 엄격 모드에서 `TypeError`가 납니다.** 모듈은 항상 엄격 모드입니다.
- **감싼 것과 원래 객체는 `===`로 다릅니다.**
- **안에 든 객체까지는 감싸지지 않습니다.** `get`에서 객체가 나오면 그것도 감싸 돌려줘야 합니다.
- **`#비공개` 속성이나 `Map`은 감싸면 에러가 납니다.** `this`가 감싼 객체가 되기 때문입니다.
- **느립니다.** 자주 도는 반복문 안에서는 피합니다.
