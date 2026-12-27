**스무고개를 하는 나무를 여러 그루 만들어 함께 답하게 하는 모델.** 표로 된 데이터에서는 신경망보다 잘 맞는 경우가 많아 가장 먼저 써 볼 만합니다.

## 결정 트리: 스무고개

```text
          나이가 30보다 많은가?
          ├ 예    → 연봉이 5천보다 많은가?
          │         ├ 예    → 산다
          │         └ 아니요 → 안 산다
          └ 아니요 → 안 산다
```

어떤 질문을 할지는 데이터를 보고 고릅니다. **나눈 뒤 양쪽이 가장 깨끗해지는 질문**을 찾습니다. 이 '섞인 정도'가 지니 불순도입니다.

```text
지니 = 1 - (종류마다 비율²의 합)

반반 섞임 [5, 5]    1 - (0.5² + 0.5²) = 0.5
한 종류뿐 [10, 0]   1 - (1²)          = 0
```

나무 하나는 끝까지 자라면 학습 데이터를 통째로 외웁니다. 그래서 여러 그루를 씁니다.

## 여러 그루를 쓰는 두 가지 방법

| | 랜덤 포레스트 | 그래디언트 부스팅 |
|---|---|---|
| 만드는 법 | 서로 다르게 **따로** 키운다 | 앞 나무가 틀린 만큼을 **이어서** 배운다 |
| 답하는 법 | 다수결 또는 평균 | 모두 더하기 |
| 나무를 늘리면 | 안정될 뿐 과적합되지 않는다 | 너무 많으면 과적합된다 |
| 조절 | 거의 필요 없다 | 학습률, 나무 수, 깊이 |
| scikit-learn | `RandomForestClassifier` | `HistGradientBoostingClassifier` |

랜덤 포레스트의 나무가 서로 다른 까닭은 두 가지입니다. 나무마다 줄을 **무작위로 다시 뽑고**, 질문마다 열을 **일부만** 봅니다.

```python-ai run
from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import HistGradientBoostingClassifier, RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0, stratify=y)

for model in [
    DecisionTreeClassifier(random_state=0),
    RandomForestClassifier(random_state=0),
    HistGradientBoostingClassifier(random_state=0),
]:
    model.fit(X_train, y_train)
    print(f"{type(model).__name__:31} 학습 {model.score(X_train, y_train):.3f}  테스트 {model.score(X_test, y_test):.3f}")
```

세 모델 모두 학습 점수는 거의 1.0입니다. 차이는 테스트 점수에서 납니다.

## 전처리가 거의 필요 없다

- **크기를 맞추지 않아도 됩니다.** 질문은 크고 작음만 봅니다. `StandardScaler`가 없어도 결과가 같습니다.
- **`HistGradientBoosting…`은 빈 값도 그대로 받습니다.**
- 글자로 된 열은 숫자로 바꿔야 합니다.

## 어떤 열이 중요했나

| 방법 | 특징 |
|---|---|
| `model.feature_importances_` | 바로 볼 수 있다. 모두 더하면 1. 값의 종류가 많은 열을 높게 본다 |
| `permutation_importance(model, X_test, y_test)` | 열 하나를 뒤섞었을 때 점수가 얼마나 떨어지는지 본다. 더 믿을 만하다 |

중요하다는 것은 **맞히는 데 쓸모가 있었다**는 뜻이지, 그것이 원인이라는 뜻은 아닙니다.

## 자주 하는 실수

- **학습 점수를 보고 좋아합니다.** 나무는 원래 외웁니다. 테스트 점수나 교차 검증을 봅니다.
- **배운 범위 밖을 묻습니다.** 회귀 나무는 본 값들의 평균으로 답하므로, 본 적 없이 큰 값은 절대 나오지 않습니다.
- **`random_state`를 정하지 않습니다.** 돌릴 때마다 점수가 조금씩 달라져 비교하기 어렵습니다.
