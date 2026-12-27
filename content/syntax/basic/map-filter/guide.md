**리스트를 한 번에 바꾸고(map), 고르고(filter), 하나로 모으는(reduce) 방법.** "어떻게 돌지"가 아니라 "무엇을 원하는지"를 적습니다.

## 언제 쓰나

- 모든 값을 같은 방법으로 바꿀 때: 가격 목록 → 할인된 가격 목록
- 조건에 맞는 것만 남길 때: 전체 사용자 → 성인만
- 하나의 값으로 모을 때: 합계, 가장 긴 이름

여러 일을 한꺼번에 하거나 중간에 멈춰야 하면 반복문이 더 읽기 쉽습니다.

## 언어별 문법

| 언어 | 바꾸기 | 고르기 | 모으기 |
|---|---|---|---|
| Kotlin | `list.map { it * 2 }` | `list.filter { it > 1 }` | `list.fold(0) { a, b -> a + b }`, `sum()` |
| Java | `list.stream().map(n -> n * 2).toList()` | `.filter(n -> n > 1)` | `.reduce(0, Integer::sum)` |
| Go | 반복문 | 반복문, `slices.DeleteFunc` | 반복문 |
| Python | `[n * 2 for n in a]` | `[n for n in a if n > 1]` | `sum(a)`, `functools.reduce` |
| TypeScript, JavaScript | `a.map((n) => n * 2)` | `a.filter((n) => n > 1)` | `a.reduce((s, n) => s + n, 0)` |
| C | 반복문 | 반복문 | 반복문 |
| C++ | `v \| std::views::transform(f)` | `v \| std::views::filter(f)` | `std::accumulate(…, 0)` |

## 함께 자주 쓰는 것

| 언어 | 찾기 | 하나라도 / 모두 | 정렬 | 묶기 |
|---|---|---|---|---|
| Kotlin | `find { }` | `any { }`, `all { }` | `sortedBy { }` | `groupBy { }` |
| Java | `.filter().findFirst()` | `.anyMatch()`, `.allMatch()` | `.sorted(Comparator.comparing(…))` | `Collectors.groupingBy` |
| Go | `slices.IndexFunc` | `slices.ContainsFunc` | `slices.SortFunc` | 맵에 `append` |
| Python | `next((…), None)` | `any(…)`, `all(…)` | `sorted(a, key=…)` | `defaultdict(list)` |
| TypeScript, JavaScript | `find()` | `some()`, `every()` | `toSorted()` | `Object.groupBy()` |
| C++ | `std::ranges::find_if` | `any_of`, `all_of` | `std::ranges::sort` | 맵에 `push_back` |

## 원래 리스트는 바뀌지 않습니다

`map`과 `filter`는 새 리스트를 만들어 돌려줍니다. 원래 것은 그대로입니다. 그래서 이어 붙여 쓸 수 있습니다.

## 자주 하는 실수

- **Kotlin에서 단계가 많고 리스트가 크면 `asSequence()`를 붙입니다.** 단계마다 새 리스트를 만들지 않습니다.
- **Java의 스트림은 한 번만 쓸 수 있습니다.** 다시 쓰려면 `stream()`을 다시 부릅니다.
- **Java의 스트림은 마지막에 `toList()`나 `sum()` 같은 끝맺음이 있어야 실행됩니다.**
- **Go에는 `map`과 `filter`가 없습니다.** 반복문이 보통 방법입니다. 결과 슬라이스를 `make`로 미리 잡으면 빠릅니다.
- **Python의 `map()`과 `filter()`는 리스트가 아닙니다.** 출력하려면 `list()`로 감쌉니다. 컴프리헨션이 더 흔합니다.
- **JavaScript, TypeScript에서 화살표 함수에 중괄호를 쓰면 `return`이 필요합니다.** 빼먹으면 모두 `undefined`가 됩니다.
- **JavaScript, TypeScript의 `reduce`에는 처음 값을 꼭 줍니다.** 빈 배열이면 에러가 납니다.
- **C에서는 결과를 담을 배열을 미리 준비해야 합니다.** 거르면 몇 개가 남는지도 함께 돌려줍니다.
- **C++의 `views`는 값을 만들지 않고 볼 때마다 계산합니다.** 원래 벡터가 사라지면 쓸 수 없습니다.
