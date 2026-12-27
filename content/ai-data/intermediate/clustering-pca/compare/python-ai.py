import matplotlib.pyplot as plt
import pandas as pd
from sklearn.cluster import KMeans
from sklearn.datasets import load_wine
from sklearn.decomposition import PCA
from sklearn.metrics import silhouette_score
from sklearn.preprocessing import StandardScaler

wine = load_wine(as_frame=True)
X = StandardScaler().fit_transform(wine.data)  # 거리로 계산하므로 크기를 맞춘다
print("원래 모양", X.shape)

# 몇 묶음이 좋을까
rows = []
for k in range(2, 7):
    model = KMeans(n_clusters=k, n_init=10, random_state=0).fit(X)
    rows.append({"묶음 수": k, "퍼진 정도": model.inertia_, "실루엣": silhouette_score(X, model.labels_)})
display(pd.DataFrame(rows).round(3))

labels = KMeans(n_clusters=3, n_init=10, random_state=0).fit_predict(X)

# 묶음마다 어떤 특징이 있나: 원래 단위로 본다
display(wine.data.groupby(labels)[["alcohol", "flavanoids", "proline"]].mean().round(2))

# 정답과 견주어 보기. 묶음 번호는 정답 번호와 상관없다
display(pd.crosstab(labels, wine.target, rownames=["묶음"], colnames=["실제 품종"]))

# 열 13개를 2개로 줄여서 그리기
pca = PCA(n_components=2)
flat = pca.fit_transform(X)
print("남은 정보", pca.explained_variance_ratio_.round(3))
plt.scatter(flat[:, 0], flat[:, 1], c=labels, s=20)
plt.title("와인 178병을 세 묶음으로")
plt.xlabel("새 열 1")
plt.ylabel("새 열 2")
plt.show()
