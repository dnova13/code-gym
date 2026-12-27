import pandas as pd

df = pd.DataFrame({
    "날짜": ["2025-03-01", "2025-03-02", "2025-03-03", "2025-03-04"],
    "가격": ["1,200원", "800원", None, "2,000원"],
    "수량": ["3", "없음", "5", "2"],
})
print(df.isna().sum().to_dict())

# 글자를 숫자와 날짜로
df["날짜"] = pd.to_datetime(df["날짜"])
df["가격"] = pd.to_numeric(df["가격"].str.replace("[,원]", "", regex=True))
df["수량"] = pd.to_numeric(df["수량"], errors="coerce")  # 못 바꾸면 빈 값
display(df)

# 채우기와 버리기
df["가격"] = df["가격"].fillna(df["가격"].median())
clean = df.dropna(subset=["수량"]).astype({"수량": int})
display(clean)

print(clean["날짜"].dt.day_name().tolist())
print((clean["가격"] * clean["수량"]).sum())
