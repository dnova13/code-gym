**시작할 때와 끝날 때 할 일을 묶어 두는 것.** `with`를 쓰면 중간에 에러가 나도 정리 코드가 반드시 실행됩니다.

## 동작 원리

```text
with open("a.txt") as f:     1. __enter__() 실행, 반환값이 f에 들어감
    data = f.read()          2. 본문 실행
                             3. __exit__() 실행 (에러가 나도 실행)
```

`try/finally`를 매번 쓰는 대신, 정리하는 방법을 객체가 알고 있게 하는 것입니다.

## 만드는 방법 두 가지

**클래스**: `__enter__`와 `__exit__`를 만듭니다. 상태가 많을 때 좋습니다.

**함수**: `@contextmanager`를 붙이고 `yield`를 한 번 씁니다. `yield` 앞이 시작, 뒤가 정리입니다.

```python run
from contextlib import contextmanager

@contextmanager
def section(name):
    print(f"<{name}>")
    try:
        yield name.upper()
    finally:
        print(f"</{name}>")

with section("menu") as title:
    print(title)
```

## __exit__의 인자

`__exit__(self, exc_type, exc, tb)`는 에러가 났을 때 그 정보를 받습니다. 에러가 없으면 셋 다 `None`입니다. **`True`를 반환하면 에러를 삼킵니다.**

## 자주 하는 실수

- **`@contextmanager`에서 `try/finally`를 빼먹습니다.** 본문에서 에러가 나면 `yield` 자리에서 에러가 터져 정리 코드가 실행되지 않습니다.
- **`__enter__`에서 `return self`를 빼먹습니다.** `as` 뒤 변수가 `None`이 됩니다.
- **`__exit__`에서 무심코 `True`를 반환합니다.** 에러가 조용히 사라져 찾기 어렵습니다.
