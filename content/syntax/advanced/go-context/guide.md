**작업을 그만하라는 신호와 시간 제한을 함수들 사이로 전달하는 것.** 사용자가 페이지를 닫았는데 서버가 계속 DB를 조회하는 낭비를 막습니다.

## 동작 원리

context는 나무 모양으로 이어집니다. 부모를 취소하면 자식도 모두 취소됩니다.

```text
context.Background()
  └─ WithTimeout(3초)          요청 전체
       ├─ WithCancel           DB 조회
       └─ WithTimeout(1초)     외부 API 호출
```

취소되면 `ctx.Done()` 채널이 닫힙니다. 고루틴은 이 채널을 `select`로 지켜보다가 **스스로** 멈춥니다. 밖에서 강제로 멈추는 방법은 없습니다.

## 만들기

| 함수 | 취소되는 때 |
|---|---|
| `context.WithCancel(parent)` | `cancel()`을 부를 때 |
| `context.WithTimeout(parent, 3*time.Second)` | 시간이 지나거나 `cancel()`을 부를 때 |
| `context.WithDeadline(parent, 시각)` | 그 시각이 되거나 `cancel()`을 부를 때 |

취소된 이유는 `ctx.Err()`로 압니다. `context.Canceled` 또는 `context.DeadlineExceeded`입니다.

## 약속

- 첫 번째 인자로 `ctx context.Context`를 받습니다.
- 구조체에 저장하지 않고 계속 넘깁니다.
- 뭘 넣을지 모르겠으면 `nil` 대신 `context.TODO()`를 넣습니다.

## 자주 하는 실수

- **`defer cancel()`을 빼먹습니다.** 시간 제한을 걸었어도 불러야 타이머가 바로 정리됩니다.
- **`time.Sleep`은 취소를 모릅니다.** `select`로 `time.After`와 `ctx.Done()`을 함께 기다립니다.
- **`WithValue`에 일반 인자를 넣습니다.** 요청 ID처럼 요청을 따라다니는 정보에만 씁니다.
