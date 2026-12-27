import matplotlib.pyplot as plt
import pandas as pd

df = pd.DataFrame({
    "매장": ["서울", "부산", "서울", "부산", "서울"],
    "메뉴": ["커피", "커피", "케이크", "케이크", "커피"],
    "매출": [10, 20, 30, 40, 50],
})

display(df)  # display는 표로, print는 글자로 보여준다

summary = df.groupby("매장", as_index=False).agg(
    합계=("매출", "sum"),
    건수=("매출", "size"),
)
display(summary)

# transform: 줄 수를 유지한 채 묶음의 값을 옆에 붙인다
df["비중"] = df["매출"] / df.groupby("매장")["매출"].transform("sum")
display(df)

df.groupby("메뉴")["매출"].sum().plot.bar(title="메뉴별 매출", rot=0)
plt.show()
