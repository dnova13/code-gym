import matplotlib.pyplot as plt
import numpy as np
import pandas as pd

# 석 달 동안의 하루 매출. 주말에 더 많이 팔린다
rng = np.random.default_rng(0)
days = pd.date_range("2026-01-01", "2026-03-31", freq="D")
sales = 100 + np.arange(len(days)) * 0.5 + (days.day_of_week >= 5) * 40 + rng.normal(0, 8, len(days))
df = pd.DataFrame({"날짜": days, "매출": sales.round(1)})

# 날짜에서 꺼내기
df["월"] = df["날짜"].dt.month
df["주말"] = df["날짜"].dt.day_of_week >= 5
display(df.head())
print(df.groupby("주말")["매출"].mean().round(1))

daily = df.set_index("날짜")["매출"]

# 월별로 묶고 지난달과 비교하기
monthly = daily.resample("MS").sum().to_frame("합계")
monthly["지난달"] = monthly["합계"].shift(1)
monthly["늘어난 비율"] = monthly["합계"].pct_change().round(3)
display(monthly)

# 기간으로 고르기
print(daily.loc["2026-02-10":"2026-02-12"])

# 7일 평균으로 들쭉날쭉한 것을 고르게
plt.plot(daily.index, daily, alpha=0.4, label="하루 매출")
plt.plot(daily.index, daily.rolling(7).mean(), linewidth=2, label="7일 평균")
plt.title("하루 매출과 7일 평균")
plt.legend()
plt.show()
