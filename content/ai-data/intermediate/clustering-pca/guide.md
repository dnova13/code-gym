**정답 없이 데이터만 보고 배우는 두 가지 방법.** 군집화는 비슷한 **줄**끼리 묶고, 차원 축소는 많은 **열**을 몇 개로 줄입니다.

| | 군집화 (KMeans) | 차원 축소 (PCA) |
|---|---|---|
| 하는 일 | 줄마다 묶음 번호를 붙인다 | 열을 적은 수로 새로 만든다 |
| 결과 모양 | `(줄,)` | `(줄, 새 열의 수)` |
| 쓰는 곳 | 고객 나누기, 비슷한 상품 묶기 | 그림으로 보기, 겹치는 열 줄이기 |

## KMeans: 두 가지를 되풀이한다

1. 점마다 **가장 가까운 중심**에 붙는다.
2. 중심을 **자기에게 붙은 점들의 평균**으로 옮긴다.
3. 더 바뀌지 않으면 멈춘다.

```steps
- { cells: ["1", "2", "3", "10", "11", "12"], active: [0, 1], text: "중심을 1과 2에 두고 시작합니다." }
- { cells: ["1", "2", "3", "10", "11", "12"], done: [0], active: [1, 2, 3, 4, 5], text: "2부터는 모두 중심2에 가깝습니다. 중심2는 평균인 7.6으로 옮겨 갑니다." }
- { cells: ["1", "2", "3", "10", "11", "12"], done: [0, 1, 2], active: [3, 4, 5], text: "이제 1, 2, 3은 중심1에 가깝습니다. 중심은 2와 11이 되고 더 바뀌지 않습니다." }
```

```python-ai run
import numpy as np
from sklearn.cluster import KMeans

X = np.array([[1, 1], [1, 2], [9, 9], [8, 9]], dtype=float)
model = KMeans(n_clusters=2, random_state=0, n_init=10).fit(X)
print(model.labels_)           # 줄마다 묶음 번호
print(model.cluster_centers_)  # 묶음의 중심
print(model.inertia_)          # 중심까지 거리의 제곱을 모두 더한 것. 작을수록 잘 모였다
```

## 몇 묶음으로 나눌까

`inertia_`는 묶음을 늘리면 **언제나 줄어듭니다.** 가장 작은 것을 고르면 안 됩니다.

- **꺾이는 곳**: 줄어들다가 갑자기 완만해지는 자리를 고릅니다.
- **실루엣 점수**: 내 묶음에는 가깝고 옆 묶음과는 먼 정도입니다. -1 ~ 1이고 **클수록** 좋습니다. `silhouette_score(X, labels)`
- 쓰는 목적이 먼저입니다. 광고를 세 가지만 만들 수 있다면 세 묶음입니다.

## PCA: 가장 넓게 퍼진 방향을 찾는다

키와 몸무게처럼 함께 움직이는 열은 '체격' 하나로 줄여도 잃는 것이 적습니다. PCA는 데이터가 **가장 넓게 퍼진 방향**을 첫 번째 새 열로, 그와 직각인 방향 중 가장 넓은 것을 두 번째 새 열로 삼습니다.

```python-ai run
from sklearn.datasets import load_iris
from sklearn.decomposition import PCA
from sklearn.preprocessing import StandardScaler

X = StandardScaler().fit_transform(load_iris().data)  # (150, 4)
pca = PCA(n_components=2)
small = pca.fit_transform(X)
print(small.shape)
print(pca.explained_variance_ratio_.round(3), pca.explained_variance_ratio_.sum().round(3))
```

`explained_variance_ratio_`는 새 열마다 **원래 정보를 얼마나 담았는지**입니다. 두 열로 96%쯤 남았습니다. 비율로 정하려면 `PCA(n_components=0.95)`처럼 소수를 넣습니다.

## 자주 하는 실수

- **크기를 맞추지 않습니다.** 둘 다 거리로 계산합니다. 연봉(만 단위)과 나이를 그대로 넣으면 연봉만 봅니다. `StandardScaler`가 먼저입니다.
- **묶음 번호에 뜻이 있다고 여깁니다.** 0번과 1번은 이름표일 뿐이고, 다시 돌리면 바뀔 수 있습니다.
- **테스트 데이터까지 넣어 `fit`합니다.** PCA도 학습 데이터로만 `fit`하고 테스트에는 `transform`만 합니다.
- **둥글지 않은 모양에 KMeans를 씁니다.** 초승달처럼 길게 휜 모양은 못 나눕니다. `DBSCAN`을 씁니다.
