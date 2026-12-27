**모델이 읽을 수 있는 숫자로, 비교할 수 있는 크기로 바꾸는 일.** 모델은 글자를 모르고, 키와 연봉의 크기 차이도 모릅니다.

## 무엇을 하나

| 데이터 | 바꾸기 | 도구 |
|---|---|---|
| 크기가 제각각인 숫자 | 평균 0, 표준편차 1로 | `StandardScaler` |
| 정해진 범위가 필요한 숫자 | 0 ~ 1로 | `MinMaxScaler` |
| 순서가 없는 종류 (도시) | 종류마다 0/1 열 | `OneHotEncoder` |
| 순서가 있는 종류 (소, 중, 대) | 0, 1, 2 | `OrdinalEncoder` |
| 빈 값 | 대푯값으로 | `SimpleImputer` |

도시를 `서울=0, 부산=1, 대전=2`로 바꾸면 모델은 "대전이 부산의 두 배"라고 읽습니다. 그래서 열을 나눕니다.

## fit과 transform

```text
fit        평균과 표준편차를 알아낸다          ← 학습 데이터로만
transform  알아낸 값으로 바꾼다                ← 학습, 테스트 모두
```

테스트 데이터는 **학습 데이터에서 구한 평균**으로 바꿉니다. 실제로 쓸 때는 새 데이터 한 줄만 들어오므로 평균을 구할 수도 없습니다.

```python-ai run
import numpy as np
from sklearn.preprocessing import StandardScaler

train = np.array([[0.0], [10.0]])
test = np.array([[15.0]])

scaler = StandardScaler().fit(train)  # 평균 5, 표준편차 5를 기억한다
print(scaler.transform(train).ravel())
print(scaler.transform(test).ravel())  # (15 - 5) / 5
```

## 한 줄로 묶기

전처리와 모델을 `Pipeline`으로 묶으면 `fit`과 `predict`만 부르면 됩니다. 테스트에 `fit`하는 실수도 막아 줍니다.

## 크기를 맞춰야 하는 모델

| 필요하다 | 필요 없다 |
|---|---|
| 신경망, 선형 모델, k-최근접 이웃, SVM | 결정 트리, 랜덤 포레스트, 그래디언트 부스팅 |

트리는 "30보다 큰가"만 보므로 크기가 상관없습니다.

## 자주 하는 실수

- **테스트에도 `fit_transform`을 합니다.** 학습 때와 다른 기준이 됩니다.
- **학습 때 없던 종류가 들어와 오류가 납니다.** `OneHotEncoder(handle_unknown="ignore")`로 모두 0이 되게 합니다.
- **전체 데이터로 `fit`한 뒤 나눕니다.** 데이터 누수입니다.
