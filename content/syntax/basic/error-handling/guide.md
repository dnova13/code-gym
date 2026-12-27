**일이 잘못됐을 때 알리고, 받아서 처리하는 것.** 크게 두 방식이 있습니다. 예외를 던지고 잡는 방식과, 에러를 값으로 돌려주는 방식입니다.

## 언제 쓰나

- 파일이 없거나 네트워크가 끊기는 것처럼 **언제든 일어날 수 있는 일**을 처리할 때
- 잘못된 값이 들어왔을 때 엉뚱한 결과를 내는 대신 바로 알릴 때

## 던지고 받기

| 언어 | 던지기 | 받기 | 항상 실행 |
|---|---|---|---|
| Kotlin | `throw IllegalArgumentException("…")` | `try { } catch (e: Exception) { }` | `finally { }` |
| Java | `throw new IllegalArgumentException("…")` | `try { } catch (Exception e) { }` | `finally { }` |
| Go | `return 0, errors.New("…")` | `if err != nil { }` | `defer f()` |
| Python | `raise ValueError("…")` | `try:` / `except ValueError as e:` | `finally:` |
| TypeScript, JavaScript | `throw new Error("…")` | `try { } catch (e) { }` | `finally { }` |
| C | `return -1;` | `if (result < 0) { }` | 직접 정리 |
| C++ | `throw std::runtime_error("…");` | `try { } catch (const std::exception& e) { }` | 객체가 사라질 때 자동 정리 |

## 자원을 자동으로 닫기

| 언어 | 방법 |
|---|---|
| Kotlin | `file.bufferedReader().use { … }` |
| Java | `try (var r = new FileReader("a")) { … }` |
| Go | `defer file.Close()` |
| Python | `with open("a") as f:` |
| TypeScript, JavaScript | `finally`에서 닫기 |
| C | 끝나는 곳마다 `fclose(f)` |
| C++ | 변수가 사라질 때 자동으로 닫힘 (RAII) |

## Java의 두 가지 예외

- **검사 예외** (`IOException` 등): 잡거나, 메서드에 `throws`로 적어야 컴파일됩니다.
- **비검사 예외** (`RuntimeException`과 그 아래): 적지 않아도 됩니다.

다른 언어에는 이 구분이 없습니다.

## 자주 하는 실수

- **Kotlin, Java, Python, C++는 좁은 예외를 먼저 잡아야 합니다.** 넓은 것을 먼저 잡으면 아래가 실행되지 않습니다.
- **예외를 잡고 아무것도 안 하면 안 됩니다.** Java, Python, JavaScript, TypeScript에서 원인을 찾을 수 없는 버그의 흔한 이유입니다.
- **Kotlin은 `runCatching`으로 잡으면 취소 신호까지 삼킬 수 있습니다.** 코루틴 안에서는 조심합니다.
- **Go에서 에러를 `_`로 버리지 않습니다.** 받은 바로 다음 줄에서 확인하는 것이 습관입니다.
- **Go에서 에러를 감쌀 때는 `%w`를 씁니다.** `%v`로 감싸면 `errors.Is`로 찾을 수 없습니다.
- **Python의 `except:`만 쓰면 Ctrl+C까지 잡습니다.** 최소한 `except Exception:`으로 씁니다.
- **TypeScript의 `catch (e)`에서 `e`는 `unknown`입니다.** `e instanceof Error`로 확인한 뒤 씁니다.
- **JavaScript에서 `await` 없이 부른 비동기 함수의 에러는 `try`로 잡히지 않습니다.**
- **C는 확인하지 않아도 아무도 알려주지 않습니다.** 함수의 반환값을 꼭 확인합니다.
- **C++의 예외는 참조로 받습니다.** 값으로 받으면 자식 예외의 정보가 잘려 나갑니다.
