import numpy as np
from sklearn.model_selection import train_test_split

rng = np.random.default_rng(0)
X = rng.normal(size=(200, 3))
y = (rng.random(200) < 0.1).astype(int)  # 드문 종류: 약 10%
print("전체에서 1의 비율", y.mean())

# 테스트를 떼고, 남은 것에서 검증을 다시 뗀다 → 60 / 20 / 20
X_rest, X_test, y_rest, y_test = train_test_split(X, y, test_size=0.2, random_state=0, stratify=y)
X_train, X_val, y_train, y_val = train_test_split(X_rest, y_rest, test_size=0.25, random_state=0, stratify=y_rest)

for name, part in [("학습", y_train), ("검증", y_val), ("테스트", y_test)]:
    print(f"{name} {len(part)}개, 1의 비율 {part.mean():.3f}")

# 시간 순서가 있으면 섞지 않고 뒤쪽을 뗀다
days = np.arange(10)
past, future = train_test_split(days, test_size=0.3, shuffle=False)
print(past, future)
