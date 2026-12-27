**템플릿은 타입을 비워 둔 설계도입니다.** 쓰는 타입마다 컴파일러가 코드를 새로 찍어 냅니다. 고급에서는 조건을 붙이고, 개수를 비우고, 컴파일할 때 계산합니다.

## 조건 붙이기: concept (C++20)

```text
template <typename T>
concept Number = std::integral<T> || std::floating_point<T>;

template <Number T>
T sum(const std::vector<T>& v);
```

조건이 맞지 않으면 "이 조건을 지키지 않았다"고 알려줍니다. 조건이 없으면 안쪽 깊은 곳에서 알아보기 어려운 에러가 쏟아집니다.

`requires`로 "이런 코드가 돼야 한다"고 적을 수도 있습니다.

```text
template <typename T>
concept Drawable = requires(T t) { t.draw(); };
```

## 몇 개든 받기

| 모양 | 뜻 |
|---|---|
| `typename... Args` | 타입 여러 개 |
| `Args... args` | 인자 여러 개 |
| `sizeof...(args)` | 몇 개인지 |
| `(args + ...)` | 모두 더하기 (접기 식) |
| `((std::cout << args << " "), ...)` | 하나씩 실행하기 |

## 컴파일할 때 정하기

| 쓰는 것 | 하는 일 |
|---|---|
| `if constexpr (조건)` | 맞지 않는 쪽은 컴파일하지도 않는다 |
| `constexpr` 함수 | 컴파일할 때 계산할 수 있다 |
| 특수화 `template <> struct X<bool>` | 특정 타입만 따로 만든다 |
| `template <std::size_t N>` | 타입이 아니라 값을 받는다 |

## 자주 하는 실수

- **템플릿의 본문은 헤더에 둬야 합니다.** `.cpp`에 두면 쓰는 곳에서 찍어 낼 수 없어 링크 에러가 납니다.
- **그냥 `if`로 타입을 나누면 안 맞는 쪽도 컴파일됩니다.** `if constexpr`를 씁니다.
- **타입마다 코드가 생깁니다.** 큰 템플릿을 많은 타입에 쓰면 실행 파일이 커집니다.
