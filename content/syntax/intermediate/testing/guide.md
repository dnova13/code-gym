**코드가 맞는지 확인하는 코드.** 한 번 적어 두면 고칠 때마다 전부 다시 확인할 수 있습니다.

## 좋은 테스트의 모양

세 단계로 적습니다. **준비**(값 만들기) → **실행**(함수 부르기) → **확인**(결과 비교)

무엇을 넣어 볼지가 가장 중요합니다.

- 보통 값 하나
- **경계**: 0, 1, 빈 목록, 딱 그 값, 하나 모자란 값
- 잘못된 값: 음수, `null`, 형식이 틀린 글

## 언어별 도구

| 언어 | 도구 | 같은지 확인 | 실행 |
|---|---|---|---|
| Kotlin | `kotlin.test`, JUnit | `assertEquals(3, add(1, 2))` | `gradle test` |
| Java | JUnit | `assertEquals(3, add(1, 2))` | `mvn test`, `gradle test` |
| Go | 표준 `testing` | `if got != want { t.Errorf(…) }` | `go test ./...` |
| Python | `pytest`, 표준 `unittest` | `assert add(1, 2) == 3` | `pytest` |
| TypeScript, JavaScript | 표준 `node:test`, Vitest, Jest | `assert.equal(add(1, 2), 3)` | `node --test`, `npx vitest` |
| C | 표준 `assert`, Unity | `assert(add(1, 2) == 3)` | 만들어서 실행 |
| C++ | GoogleTest, Catch2 | `EXPECT_EQ(add(1, 2), 3)` | `ctest` |

이 앱에서는 외부 도구 없이 작은 확인 함수를 직접 만들어 씁니다. 생각하는 방법은 똑같습니다.

## 표로 적기

값만 다르고 하는 일이 같으면 표로 만들어 돌립니다. Go에서는 이것이 표준 모양이고, 다른 언어의 도구에도 같은 기능이 있습니다.

| 언어 | 문법 |
|---|---|
| Kotlin, Java | `@ParameterizedTest`와 `@CsvSource` |
| Go | 구조체 슬라이스를 돌며 `t.Run(name, …)` |
| Python | `@pytest.mark.parametrize("n,want", [(1, 1), (2, 4)])` |
| TypeScript, JavaScript | `test.each([[1, 1], [2, 4]])("…", (n, want) => …)` |
| C | 구조체 배열과 반복문 |
| C++ | `INSTANTIATE_TEST_SUITE_P` |

## 자주 하는 실수

- **잘 되는 값만 넣습니다.** 버그는 경계에 삽니다. "이상"과 "초과"가 헷갈리면 딱 그 값을 넣어 봅니다.
- **코드의 결과를 그대로 기댓값으로 붙여 넣습니다.** 틀린 결과를 맞다고 확인하게 됩니다.
- **테스트끼리 순서에 기댑니다.** 하나만 따로 돌려도 되도록 매번 새로 준비합니다.
- **소수를 `==`로 비교합니다.** `0.1 + 0.2`는 `0.3`이 아닙니다. 차이가 아주 작은지 봅니다.
- **Java의 `assertEquals`는 기댓값이 먼저입니다.** 뒤집으면 실패 메시지가 거꾸로 나옵니다.
- **Java의 `assert` 문은 `-ea`를 주지 않으면 실행되지 않습니다.** 테스트에는 `assertEquals`를 씁니다.
- **Go에서 `t.Errorf`는 계속하고 `t.Fatalf`는 멈춥니다.**
- **Go의 테스트 파일은 이름이 `_test.go`로 끝나야 합니다.**
- **Python의 테스트 함수는 이름이 `test_`로 시작해야 `pytest`가 찾습니다.**
- **JavaScript, TypeScript에서 `await`를 빼면 비동기 테스트가 실패해도 통과합니다.**
- **JavaScript, TypeScript에서 객체는 `deepEqual`로 비교합니다.** `equal`은 같은 객체인지 봅니다.
- **C의 `assert`는 `NDEBUG`를 켜면 사라집니다.** 안에 꼭 실행돼야 하는 코드를 넣지 않습니다.
- **C++의 `EXPECT_EQ`는 계속하고 `ASSERT_EQ`는 멈춥니다.**
