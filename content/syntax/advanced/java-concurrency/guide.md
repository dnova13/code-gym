**여러 스레드가 함께 일할 때 쓰는 표준 도구들입니다.** 스레드를 직접 만들기보다 `ExecutorService`에 일을 맡기고, 함께 쓰는 값은 잠그거나 원자적 클래스로 다룹니다.

## 무엇이 문제인가

`count++`는 한 번에 끝나지 않습니다. **읽고, 더하고, 쓰는** 세 단계입니다. 두 스레드가 동시에 하면 하나가 사라집니다.

```steps
- { cells: ["count = 5", "A: ?", "B: ?"], active: [0], text: "두 스레드가 함께 1을 더하려고 합니다." }
- { cells: ["count = 5", "A: 5", "B: 5"], active: [1, 2], text: "둘 다 5를 읽었습니다." }
- { cells: ["count = 6", "A: 6", "B: 6"], active: [0], text: "둘 다 6을 씁니다. 두 번 더했는데 6입니다." }
```

## 도구 고르기

| 하고 싶은 일 | 도구 |
|---|---|
| 일을 맡기고 결과 받기 | `ExecutorService`, `Future` |
| 끝나면 이어서 하기 | `CompletableFuture.supplyAsync(…).thenApply(…)` |
| 숫자 하나를 함께 바꾸기 | `AtomicInteger` |
| 맵을 함께 쓰기 | `ConcurrentHashMap`의 `merge`, `computeIfAbsent` |
| 여러 줄을 한 번에 | `synchronized`, `ReentrantLock` |
| 모두 끝날 때까지 기다리기 | `CountDownLatch`, `invokeAll` |
| 만들고 쓰는 쪽을 나누기 | `BlockingQueue` |
| 기다리는 일이 아주 많을 때 | 가상 스레드 `Executors.newVirtualThreadPerTaskExecutor()` (Java 21) |

## synchronized와 volatile

- `synchronized`는 한 번에 한 스레드만 들어오게 하고, 바뀐 값이 보이는 것도 보장합니다.
- `volatile`은 **보이는 것만** 보장합니다. `volatile int`의 `++`는 여전히 안전하지 않습니다.

## 자주 하는 실수

- **`ExecutorService`를 닫지 않으면 프로그램이 끝나지 않습니다.** Java 19부터는 `try (…)`로 닫을 수 있습니다.
- **`ConcurrentHashMap`이어도 `get`한 뒤 `put`하면 안전하지 않습니다.** 그 사이에 바뀔 수 있습니다. `merge`를 씁니다.
- **잠금을 두 개 쓸 때 순서가 다르면 서로 기다리며 멈춥니다.** 항상 같은 순서로 잡습니다.
- **`Future.get()`은 안에서 난 예외를 `ExecutionException`으로 감쌉니다.** `getCause()`로 꺼냅니다.
