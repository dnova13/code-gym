import matplotlib.pyplot as plt
import numpy as np
from sklearn.datasets import load_iris
from sklearn.linear_model import LinearRegression, LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

# 회귀: 숫자 맞히기
rng = np.random.default_rng(0)
size = rng.uniform(20, 100, 60).reshape(-1, 1)          # 집의 크기. (60, 1)
price = 3 * size.ravel() + 50 + rng.normal(0, 15, 60)
line = LinearRegression().fit(size, price)
print(f"기울기 {line.coef_[0]:.2f}, 절편 {line.intercept_:.1f}, R² {line.score(size, price):.3f}")

plt.scatter(size, price, s=12)
plt.plot([20, 100], line.predict([[20], [100]]), color="tab:red")
plt.title("집의 크기와 가격")
plt.show()

# 분류: 종류 맞히기
X, y = load_iris(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0, stratify=y)
flower = make_pipeline(StandardScaler(), LogisticRegression()).fit(X_train, y_train)
print("정확도", round(flower.score(X_test, y_test), 3))
print("확률", flower.predict_proba(X_test[:1]).round(3))
