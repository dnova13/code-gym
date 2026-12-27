import matplotlib.pyplot as plt
import numpy as np
import pandas as pd

df = pd.DataFrame({"월": [1, 2, 3, 4], "서울": [10, 25, 18, 30], "부산": [8, 12, 20, 22]})
scores = np.random.default_rng(0).normal(70, 10, 300)

fig, axes = plt.subplots(1, 3, figsize=(12, 3.2))

for city in ["서울", "부산"]:
    axes[0].plot(df["월"], df[city], marker="o", label=city)
axes[0].set_title("변화: 선")
axes[0].set_xlabel("월")
axes[0].legend()

axes[1].bar(["서울", "부산"], [df["서울"].sum(), df["부산"].sum()])
axes[1].set_title("비교: 막대")

axes[2].hist(scores, bins=20)
axes[2].set_title("퍼진 모양: 히스토그램")

fig.tight_layout()
plt.show()
