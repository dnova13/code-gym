import pandas as pd

df = pd.DataFrame({
    "이름": ["민수", "영희", "철수", "지은"],
    "나이": [28, 34, 22, 41],
    "도시": ["서울", "부산", "서울", "대전"],
})

# 조건으로 줄 고르기
display(df[(df["나이"] >= 25) & (df["도시"] != "부산")])

# 줄과 열을 함께
print(df.loc[df["나이"] > 30, "이름"].tolist())
print(df.iloc[0, 1], df.iloc[-1]["이름"])  # 순서로

# loc의 범위는 끝을 포함하고 iloc는 포함하지 않는다
print(len(df.loc[0:2]), len(df.iloc[0:2]))

# 고른 자리만 바꾸기
df["구분"] = "일반"
df.loc[df["나이"] < 30, "구분"] = "청년"
display(df)

# 가장 큰 것 몇 개
display(df.nlargest(2, "나이"))
