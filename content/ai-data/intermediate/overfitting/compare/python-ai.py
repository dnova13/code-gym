import matplotlib.pyplot as plt
import numpy as np
from sklearn.model_selection import cross_val_score
from sklearn.tree import DecisionTreeRegressor

rng = np.random.default_rng(0)
X = rng.uniform(0, 6, (120, 1))
y = np.sin(X.ravel()) + rng.normal(0, 0.3, 120)

depths = range(1, 11)
train_score, val_score = [], []
for depth in depths:
    model = DecisionTreeRegressor(max_depth=depth, random_state=0)
    val_score.append(cross_val_score(model, X, y, cv=5).mean())  # 못 본 조각의 점수
    train_score.append(model.fit(X, y).score(X, y))              # 배운 것의 점수

best = depths[int(np.argmax(val_score))]
print("가장 좋은 깊이", best)

plt.plot(depths, train_score, marker="o", label="학습")
plt.plot(depths, val_score, marker="o", label="검증")
plt.axvline(best, color="gray", linestyle=":")
plt.title("깊어질수록 학습 점수만 오른다")
plt.xlabel("트리의 깊이")
plt.legend()
plt.show()
