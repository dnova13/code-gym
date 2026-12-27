**DataFrame은 이름 붙은 열이 있는 표입니다.** 엑셀 시트나 SQL 테이블을 파이썬으로 옮긴 것이라고 보면 됩니다.

## 구성

```text
          이름   나이   도시      ← columns (열 이름)
    0     민수    28   서울
    1     영희    34   부산
    2     철수    22   서울
    ↑
  index (줄 이름표)
```

- 열 하나는 **Series**입니다. 같은 종류의 값이 한 줄로 있고 인덱스가 붙습니다.
- DataFrame은 인덱스를 함께 쓰는 Series 여러 개입니다.

## 처음 만난 데이터를 살펴보는 순서

```python-ai run
import io
import pandas as pd

csv = io.StringIO("""이름,나이,도시
민수,28,서울
영희,34,부산
철수,22,서울
""")
df = pd.read_csv(csv)           # 파일이면 pd.read_csv("파일.csv")

display(df.head())              # 앞의 몇 줄
print(df.shape)                 # (줄, 열)
print(df["도시"].value_counts())  # 값마다 몇 번 나오나
display(df.describe())          # 숫자 열의 평균, 최솟값, 최댓값 등
```

`df.info()`는 열마다의 종류와 빈 값의 수를 보여 줍니다.

## 열 다루기

| 하고 싶은 일 | 코드 |
|---|---|
| 열 하나 / 여러 개 | `df["나이"]` / `df[["이름", "나이"]]` |
| 새 열 만들기 | `df["내년"] = df["나이"] + 1` |
| 이름 바꾸기 | `df.rename(columns={"나이": "age"})` |
| 빼기 | `df.drop(columns=["도시"])` |
| 정렬 | `df.sort_values("나이", ascending=False)` |

## 읽고 쓰기

| 형식 | 읽기 | 쓰기 |
|---|---|---|
| CSV | `pd.read_csv` | `df.to_csv("a.csv", index=False)` |
| 엑셀 | `pd.read_excel` | `df.to_excel` |
| SQL | `pd.read_sql(쿼리, 연결)` | `df.to_sql` |

## 자주 하는 실수

- **`df.rename(...)`만 하고 다시 담지 않습니다.** 대부분의 메서드는 원본을 두고 새 표를 돌려줍니다.
- **`df["이름", "나이"]`로 두 열을 고르려 합니다.** 대괄호가 두 겹이어야 합니다.
- **`to_csv`에 `index=False`를 빼먹습니다.** 다시 읽으면 이름 없는 열이 하나 더 생깁니다.
- **줄마다 `for`로 돕니다.** 열끼리 바로 계산하는 것이 훨씬 빠릅니다.
