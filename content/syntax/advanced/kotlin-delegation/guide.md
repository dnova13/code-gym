**속성이나 인터페이스의 구현을 다른 객체에게 맡기는 것.** `by` 하나로 반복 코드를 없앱니다.

## 속성 위임

`val x by 객체`로 쓰면, `x`를 읽을 때마다 그 객체의 `getValue`가 불립니다.

```text
println(user.name)
        └─ name을 읽는다 → 위임 객체.getValue(user, "name") → 값
user.name = "하나"
        └─ name에 쓴다   → 위임 객체.setValue(user, "name", "하나")
```

자주 쓰는 것은 이미 만들어져 있습니다.

| 위임 | 하는 일 |
|---|---|
| `by lazy { }` | 처음 읽을 때 한 번만 계산하고 기억 |
| `by Delegates.observable(초깃값) { }` | 값이 바뀔 때마다 알림 |
| `by Delegates.vetoable(초깃값) { }` | 조건에 맞지 않는 변경을 거절 |
| `by map` | `Map`에 있는 값을 속성처럼 읽기 |

## 클래스 위임

`class A(b: B) : B by b`로 쓰면 인터페이스의 모든 함수를 `b`에게 넘기고, 바꾸고 싶은 것만 직접 만듭니다. 상속 없이 기능을 덧붙일 때 씁니다.

## 직접 만들기

`operator fun getValue(thisRef: Any?, property: KProperty<*>)`만 있으면 위임 객체가 됩니다. `var`라면 `setValue`도 필요합니다.

## 자주 하는 실수

- **`by lazy`는 `val`에만 됩니다.** `var`에는 쓸 수 없습니다.
- **`lazy`와 `lateinit`은 다릅니다.** `lateinit var`는 나중에 직접 넣는 것이고, `lazy`는 처음 읽을 때 저절로 계산됩니다.
- **클래스 위임에서 맡긴 객체는 바깥의 재정의를 모릅니다.** `b` 안에서 자기 함수를 부르면 `A`가 바꾼 것이 아니라 `b`의 것이 불립니다.
