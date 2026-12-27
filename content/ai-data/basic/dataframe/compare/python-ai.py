import pandas as pd

df = pd.DataFrame({
    "상품": ["노트북", "마우스", "키보드", "모니터"],
    "가격": [1200, 30, 80, 300],
    "수량": [2, 10, 5, 3],
})
print(df.shape)
display(df.head(2))

# 열끼리 바로 계산한다
df["매출"] = df["가격"] * df["수량"]

# 메서드는 새 표를 돌려준다. 이어서 쓸 수 있다
top = (
    df.sort_values("매출", ascending=False)
    .rename(columns={"상품": "이름"})
    .drop(columns=["수량"])
    .reset_index(drop=True)
)
display(top)

# 숫자 열 훑어보기
display(df.describe().round(1))
