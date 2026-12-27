**DSL은 한 가지 일을 위해 만든 작은 언어입니다.** Kotlin은 새 문법을 만들지 않고도 `html { body { … } }`처럼 읽히는 코드를 쓸 수 있습니다.

## 재료 세 가지

| 재료 | 모양 | 하는 일 |
|---|---|---|
| 받는 객체가 있는 람다 | `Menu.() -> Unit` | 람다 안의 `this`가 `Menu`가 된다 |
| 마지막 람다는 괄호 밖으로 | `menu { … }` | 블록처럼 보인다 |
| 연산자와 가운데 함수 | `+"글"`, `"a" to 1` | 짧게 적는다 |

## 만드는 순서

```text
1. 결과를 모을 클래스를 만든다          class Menu { val items = mutableListOf<String>() }
2. 그 안에 넣는 함수를 만든다            fun item(name: String) { items += name }
3. 만들고, 람다를 실행하고, 돌려준다     fun menu(block: Menu.() -> Unit) = Menu().apply(block)
```

이제 `menu { item("커피") }`라고 쓸 수 있습니다. `item` 앞에 아무것도 없는 것은 `this.item`을 생략한 것입니다.

## @DslMarker

안쪽 블록에서 바깥 블록의 함수를 실수로 부르는 일을 막습니다. 표시를 붙이면 가장 가까운 `this`의 함수만 바로 부를 수 있고, 바깥 것은 `this@menu.item(…)`처럼 적어야 합니다.

## 자주 하는 실수

- **`(Menu) -> Unit`과 `Menu.() -> Unit`은 다릅니다.** 앞의 것은 `it.item(…)`으로 써야 합니다.
- **블록 안에서 만든 객체를 부모에 넣는 것을 잊기 쉽습니다.**
- **한두 번 쓸 것이라면 이름 붙인 인자가 더 낫습니다.** `Config(host = "a", port = 80)`이면 충분할 때가 많습니다.
