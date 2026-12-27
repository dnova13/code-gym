**여러 값을 담는 두 가지 기본 그릇.** 순서대로 담으면 리스트, 이름표(키)를 붙여 담으면 맵입니다.

## 언제 쓰나

- **리스트**: 순서가 중요할 때, 번호로 꺼낼 때
- **맵**: 이름이나 id로 바로 찾을 때, 개수를 셀 때. 리스트에서 하나씩 찾는 것보다 훨씬 빠릅니다.

## 리스트

| 언어 | 만들기 | 추가 | 꺼내기 | 길이 | 들어 있는지 |
|---|---|---|---|---|---|
| Kotlin | `mutableListOf(1, 2)` | `list.add(3)` | `list[0]` | `list.size` | `3 in list` |
| Java | `new ArrayList<>(List.of(1, 2))` | `list.add(3)` | `list.get(0)` | `list.size()` | `list.contains(3)` |
| Go | `s := []int{1, 2}` | `s = append(s, 3)` | `s[0]` | `len(s)` | `slices.Contains(s, 3)` |
| Python | `[1, 2]` | `a.append(3)` | `a[0]`, 마지막은 `a[-1]` | `len(a)` | `3 in a` |
| TypeScript, JavaScript | `[1, 2]` | `a.push(3)` | `a[0]`, 마지막은 `a.at(-1)` | `a.length` | `a.includes(3)` |
| C | `int a[10] = {1, 2};` | 크기가 고정됨 | `a[0]` | 따로 세어 둠 | 직접 찾음 |
| C++ | `std::vector<int> v{1, 2};` | `v.push_back(3)` | `v[0]`, `v.at(0)` | `v.size()` | `std::find(…)` |

## 맵

| 언어 | 만들기 | 넣기 | 꺼내기 | 없으면 기본값 | 키가 있는지 |
|---|---|---|---|---|---|
| Kotlin | `mutableMapOf("a" to 1)` | `m["b"] = 2` | `m["a"]` (없으면 `null`) | `m.getOrDefault("x", 0)` | `"a" in m` |
| Java | `new HashMap<>()` | `m.put("b", 2)` | `m.get("a")` (없으면 `null`) | `m.getOrDefault("x", 0)` | `m.containsKey("a")` |
| Go | `map[string]int{"a": 1}` | `m["b"] = 2` | `m["a"]` (없으면 `0`) | `v, ok := m["x"]`로 확인 | `_, ok := m["a"]` |
| Python | `{"a": 1}` | `d["b"] = 2` | `d["a"]` (없으면 에러) | `d.get("x", 0)` | `"a" in d` |
| TypeScript, JavaScript | `new Map([["a", 1]])` | `m.set("b", 2)` | `m.get("a")` (없으면 `undefined`) | `m.get("x") ?? 0` | `m.has("a")` |
| C | **없음** | 직접 구현 | 직접 구현 | 직접 구현 | 직접 구현 |
| C++ | `std::unordered_map<std::string, int>` | `m["b"] = 2` | `m.at("a")` (없으면 예외) | `m.contains("x") ? … : 0` | `m.contains("a")` |

## 맵의 순서

| 언어 | 도는 순서 |
|---|---|
| Kotlin, Python, TypeScript, JavaScript | 넣은 순서 |
| Java | `HashMap`은 정해지지 않음. 넣은 순서는 `LinkedHashMap`, 정렬은 `TreeMap` |
| Go | 돌 때마다 **일부러 섞음** |
| C++ | `unordered_map`은 정해지지 않음. `std::map`은 키 순서 |

## 자주 하는 실수

- **Kotlin의 `listOf`는 추가할 수 없습니다.** 바꿀 리스트는 `mutableListOf`로 만듭니다.
- **Java의 `List.of`와 `Map.of`는 바꿀 수 없습니다.** 추가하면 예외가 납니다.
- **Java에서 `list.remove(1)`은 값 1이 아니라 1번 칸을 지웁니다.** 값을 지우려면 `list.remove(Integer.valueOf(1))`입니다.
- **Go의 `append`는 결과를 다시 담아야 합니다.** `s = append(s, 3)`
- **Go에서 만들지 않은 맵(`var m map[string]int`)에 넣으면 프로그램이 멈춥니다.** `make`나 `{}`로 만듭니다.
- **Python의 `b = a`는 복사가 아닙니다.** 같은 리스트에 이름이 두 개 생긴 것입니다. 복사는 `a.copy()`입니다.
- **JavaScript, TypeScript의 `sort()`는 숫자도 글자로 비교합니다.** `[10, 9]`가 그대로 `[10, 9]`입니다. `sort((a, b) => a - b)`로 씁니다.
- **C의 배열은 크기를 바꿀 수 없습니다.** 개수를 모르면 넉넉히 잡거나 `malloc`을 씁니다.
- **C++의 `m["x"]`는 키가 없으면 새로 만들어 넣습니다.** 확인만 하려면 `contains`나 `find`를 씁니다.
- **C++의 `v[10]`은 범위를 검사하지 않습니다.** 검사가 필요하면 `v.at(10)`을 씁니다.
