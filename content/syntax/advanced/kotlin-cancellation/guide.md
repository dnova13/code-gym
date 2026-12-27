**코루틴의 취소는 강제로 멈추는 것이 아니라 "그만하라"는 신호입니다.** 신호를 확인하는 곳에서만 멈춥니다. 예외는 부모로 올라가며 형제까지 취소합니다.

## 취소는 어떻게 동작하나

`job.cancel()`을 부르면 표시만 해 둡니다. `delay`, `yield`처럼 **멈출 수 있는 함수**를 만나면 거기서 `CancellationException`이 나면서 끝납니다. 계산만 하는 반복문은 신호를 보지 않으므로 계속 돕니다.

| 상황 | 할 일 |
|---|---|
| 계산만 하는 긴 반복문 | `ensureActive()`나 `isActive` 확인 |
| 끝날 때 꼭 정리할 것 | `finally { }` |
| 정리하면서 기다려야 할 때 | `finally { withContext(NonCancellable) { … } }` |
| 시간 제한 | `withTimeout(1000) { }`, `withTimeoutOrNull` |

## 예외는 위로 올라갑니다

```text
부모
├─ 자식 A   ← 예외!     1. 부모에게 알린다
└─ 자식 B               2. 부모가 B를 취소한다
                        3. 부모도 예외로 끝난다
```

형제에게 영향을 주기 싫으면 `supervisorScope { }`를 씁니다. 그때는 자식마다 직접 예외를 처리해야 합니다.

## launch와 async의 차이

- `launch`: 예외가 바로 부모로 올라갑니다.
- `async`: `await()`할 때 다시 던져집니다. 하지만 `coroutineScope` 안이라면 기다리지 않아도 부모는 취소됩니다.

## 자주 하는 실수

- **`catch (e: Exception)`이 취소 신호까지 삼킵니다.** 앞에 `catch (e: CancellationException) { throw e }`를 두거나 좁은 예외를 잡습니다.
- **`launch { }`를 `try`로 감싸도 안의 예외는 잡히지 않습니다.** `try`를 람다 안에 둡니다.
- **`GlobalScope`는 취소할 부모가 없습니다.** 새는 코루틴의 흔한 원인입니다.
