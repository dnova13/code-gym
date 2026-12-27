**어노테이션은 코드에 붙이는 이름표입니다.** 이름표만으로는 아무 일도 하지 않습니다. 누군가 읽고 일을 해야 뜻이 생깁니다.

## 언제 쓰나

- 검사 규칙, 저장할 이름처럼 **코드에 대한 설명**을 코드 옆에 두고 싶을 때
- `@Test`, `@Autowired`, `@Entity`가 모두 이 방식입니다. 프레임워크가 읽고 처리합니다.

## 만들기

```text
@Retention(RetentionPolicy.RUNTIME)   언제까지 남길지
@Target(ElementType.FIELD)            어디에 붙일 수 있는지
@interface Column {
    String value();                   꼭 적어야 하는 값
    boolean required() default false; 기본값이 있는 값
}
```

값이 `value` 하나뿐이면 이름을 생략하고 `@Column("user_name")`처럼 적을 수 있습니다.

## 언제까지 남나

| `RetentionPolicy` | 남는 곳 | 예 |
|---|---|---|
| `SOURCE` | 컴파일하면 사라짐 | `@Override` |
| `CLASS` (기본) | 클래스 파일까지. 실행할 때는 못 읽음 | 빌드 도구용 |
| `RUNTIME` | 실행할 때 리플렉션으로 읽을 수 있음 | `@Test`, `@Entity` |

## 읽기

`field.getAnnotation(Column.class)`가 이름표를 돌려줍니다. 없으면 `null`입니다. `method.isAnnotationPresent(…)`로 있는지만 볼 수도 있습니다.

## 자주 하는 실수

- **`RUNTIME`을 빼먹으면 실행할 때 항상 `null`이 나옵니다.** 기본이 `CLASS`이기 때문입니다.
- **값으로 쓸 수 있는 것은 정해져 있습니다.** 기본 타입, `String`, `Class`, enum, 다른 어노테이션, 그리고 그 배열뿐입니다.
- **`null`을 값으로 쓸 수 없습니다.** 빈 문자열 같은 기본값을 둡니다.
