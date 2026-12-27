import matplotlib.pyplot as plt
import numpy as np
from sklearn.metrics import ConfusionMatrixDisplay, mean_absolute_error, precision_score, r2_score, recall_score

rng = np.random.default_rng(0)
real = (rng.random(1000) < 0.1).astype(int)                 # 아픈 사람은 약 10%
chance = np.clip(real * 0.35 + rng.normal(0.3, 0.15, 1000), 0, 1)  # 모델이 본 확률

print("모두 건강하다고 하면 정확도", (real == 0).mean())

# 기준을 낮추면 더 많이 찾고, 더 많이 잘못 의심한다
for cut in [0.3, 0.5, 0.7]:
    pred = (chance >= cut).astype(int)
    print(f"기준 {cut}: 정밀도 {precision_score(real, pred):.2f}, 재현율 {recall_score(real, pred):.2f}")

ConfusionMatrixDisplay.from_predictions(real, (chance >= 0.5).astype(int), display_labels=["건강", "아픔"], colorbar=False)
plt.title("혼동 행렬")
plt.show()

# 회귀의 점수
price, guess = [100, 200, 300], [110, 190, 330]
print("MAE", round(mean_absolute_error(price, guess), 1), "R²", round(r2_score(price, guess), 3))
