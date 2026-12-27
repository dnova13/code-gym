**숫자를 맞히면 회귀, 종류를 맞히면 분류입니다.** 어떤 문제인지에 따라 모델과 점수 매기는 법이 달라집니다.

| | 회귀 | 분류 |
|---|---|---|
| 맞히는 것 | 숫자 (집값, 온도) | 종류 (스팸인지, 어떤 꽃인지) |
| 기본 모델 | `LinearRegression` | `LogisticRegression` |
| 신경망의 마지막 | 숫자 하나 | 종류 수만큼 + 소프트맥스 |
| 손실 | 평균 제곱 오차(MSE) | 교차 엔트로피 |
| 점수 | MAE, RMSE, R² | 정확도, 정밀도, 재현율 |

`LogisticRegression`은 이름에 회귀가 있지만 **분류** 모델입니다.

## scikit-learn의 공통 모양

모든 모델이 같은 이름의 메서드를 씁니다. 모델을 바꿔도 나머지 코드는 그대로입니다.

```python-ai run
import numpy as np
from sklearn.linear_model import LinearRegression, LogisticRegression

X = np.array([[1.0], [2.0], [3.0], [4.0]])  # (줄, 특징). 항상 2차원

price = LinearRegression().fit(X, [3, 5, 7, 9])
print(price.predict([[10.0]]), price.coef_, price.intercept_)

passed = LogisticRegression().fit(X, [0, 0, 1, 1])
print(passed.predict([[3.5]]))
print(passed.predict_proba([[3.5]]).round(2))  # 종류마다의 확률
```

끝에 `_`가 붙은 이름(`coef_`)은 `fit`으로 **배운 값**입니다.

## 로지스틱 회귀의 원리

직선으로 점수를 구하고, 그 점수를 시그모이드로 0 ~ 1의 확률로 바꿉니다. 0.5를 넘으면 1로 봅니다.

```text
점수 = 가중치 × 특징 + 절편     확률 = 1 / (1 + e^(-점수))
```

기준 0.5는 바꿀 수 있습니다. 놓치면 큰일 나는 병이라면 0.2로 낮춰 더 많이 의심합니다.

## 처음 고르기 좋은 모델

1. 선형 모델로 **기준 점수**를 만든다. 빠르고 이해하기 쉽다.
2. 표 데이터라면 `HistGradientBoosting…`이나 랜덤 포레스트를 써 본다.
3. 사진, 글, 소리라면 신경망을 쓴다.

## 자주 하는 실수

- **`X`를 1차원으로 넣습니다.** 특징이 하나여도 `(줄, 1)`이어야 합니다. `x.reshape(-1, 1)`
- **종류 번호로 회귀를 합니다.** 1번 꽃과 3번 꽃의 가운데가 2번 꽃은 아닙니다.
- **기준 점수 없이 복잡한 모델부터 씁니다.** 좋아졌는지 알 수 없습니다.
