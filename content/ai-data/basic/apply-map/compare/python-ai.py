import numpy as np
import pandas as pd

df = pd.DataFrame({
    "이름": ["민지", "준호", "서연", "도윤"],
    "반": ["x", "x", "y", "y"],
    "국어": [90, 55, 70, 100],
    "수학": [80, 65, 40, 90],
})

# 값 하나씩: map
df["반 이름"] = df["반"].map({"x": "햇님반", "y": "달님반"})

# 열끼리 계산: 가장 빠르다
df["평균"] = (df["국어"] + df["수학"]) / 2

# 조건으로 나누기: np.where, np.select
df["통과"] = np.where(df["평균"] >= 60, "통과", "재시험")
df["등급"] = np.select([df["평균"] >= 90, df["평균"] >= 70], ["A", "B"], default="C")

# 줄 하나씩: apply(axis=1). 여러 열을 함께 봐야 할 때
def best_subject(row):
    return "국어" if row["국어"] >= row["수학"] else "수학"

df["잘하는 과목"] = df.apply(best_subject, axis=1)

# 묶음 안에서 비교: transform
df["반 최고와의 차이"] = df["평균"] - df.groupby("반")["평균"].transform("max")
display(df)

# 열 하나씩: apply
print(df[["국어", "수학"]].apply(lambda col: col.max() - col.min()))
