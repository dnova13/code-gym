**실행 중에 클래스의 구조를 들여다보고 다루는 기능.** 이름만 알면 필드를 읽고 메서드를 부를 수 있습니다.

## 언제 쓰나

직접 쓸 일은 적지만, 매일 쓰는 도구가 이걸로 돌아갑니다.

- Spring이 `@Autowired`가 붙은 곳에 객체를 넣어줄 때
- Jackson이 JSON을 객체로 바꿀 때
- JUnit이 `@Test`가 붙은 메서드를 찾아 실행할 때

## 동작 원리

```text
User.java ──컴파일──> User.class ──로딩──> Class<User> 객체
                                            ├─ getDeclaredFields()   필드 목록
                                            ├─ getDeclaredMethods()  메서드 목록
                                            └─ getDeclaredConstructor()  생성자
```

JVM은 클래스를 읽을 때마다 그 정보를 담은 `Class` 객체를 하나 만듭니다. 리플렉션은 이 객체에게 물어보는 것입니다.

## Class 객체를 얻는 방법

| 방법 | 언제 |
|---|---|
| `User.class` | 타입을 알 때 |
| `user.getClass()` | 객체가 있을 때 |
| `Class.forName("com.app.User")` | 이름만 알 때 |

## get과 getDeclared의 차이

- `getMethods()`: `public`만, **상속받은 것까지**
- `getDeclaredMethods()`: `private`까지 전부, **이 클래스에 적힌 것만**

## 자주 하는 실수

- **`private`에 접근하려면 `setAccessible(true)`가 먼저 필요합니다.**
- **`getDeclaredFields()`의 순서는 보장되지 않습니다.** 필요하면 이름으로 정렬합니다.
- **호출한 메서드가 던진 예외는 `InvocationTargetException`으로 감싸집니다.** 진짜 원인은 `getCause()`에 있습니다.
- **일반 호출보다 느리고 컴파일러가 실수를 잡아주지 못합니다.** 다른 방법이 있으면 쓰지 않습니다.
