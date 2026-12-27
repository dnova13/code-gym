**`merge`는 두 표를 같은 값끼리 옆으로 잇고, `pivot`은 세로로 긴 표를 가로로 펼칩니다.** SQL의 `JOIN`과 엑셀의 피벗 테이블입니다.

## merge

```python-ai run
import pandas as pd

orders = pd.DataFrame({"고객": [1, 2, 2, 9], "금액": [10, 20, 30, 40]})
people = pd.DataFrame({"고객": [1, 2, 3], "이름": ["민수", "영희", "철수"]})

display(orders.merge(people, on="고객"))               # 양쪽에 모두 있는 것만
display(orders.merge(people, on="고객", how="left"))    # 주문은 모두 남긴다
```

| `how` | 남는 줄 | SQL |
|---|---|---|
| `inner` (기본) | 양쪽에 모두 있는 것 | `INNER JOIN` |
| `left` | 왼쪽은 모두. 없으면 빈 값 | `LEFT JOIN` |
| `outer` | 양쪽 모두 | `FULL OUTER JOIN` |

열 이름이 서로 다르면 `left_on="고객", right_on="id"`로 씁니다.

## 세로로 긴 표와 가로로 넓은 표

```text
세로로 긴 표                   가로로 넓은 표
월   매장   매출               월    서울   부산
1월  서울   10     pivot →     1월   10     20
1월  부산   20                 2월   30     40
2월  서울   30     ← melt
2월  부산   40
```

- 계산하고 그리기에는 **세로로 긴 표**가 좋습니다.
- 사람이 읽기에는 **가로로 넓은 표**가 좋습니다.

| | 같은 자리에 값이 여럿이면 |
|---|---|
| `pivot` | 오류가 난다 |
| `pivot_table` | `aggfunc`으로 모은다. 기본은 **평균** |

## 위아래로 잇기

`pd.concat([1월, 2월], ignore_index=True)`는 같은 모양의 표를 아래로 붙입니다.

## 자주 하는 실수

- **줄이 늘어납니다.** 오른쪽 표의 키가 겹치면 왼쪽 줄이 그 수만큼 복사됩니다. `validate="many_to_one"`을 주면 확인해 줍니다.
- **줄이 사라집니다.** 기본이 `inner`라서 짝이 없으면 조용히 빠집니다. 합치기 전과 후의 `len`을 비교합니다.
- **`pivot_table`의 기본이 합이라고 생각합니다.** 평균입니다. `aggfunc="sum"`을 씁니다.
- **키의 종류가 다릅니다.** 숫자 `1`과 글자 `"1"`은 이어지지 않습니다.
