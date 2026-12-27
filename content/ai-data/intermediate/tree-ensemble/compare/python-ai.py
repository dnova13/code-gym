import matplotlib.pyplot as plt
import pandas as pd
from sklearn.datasets import load_wine
from sklearn.ensemble import HistGradientBoostingClassifier, RandomForestClassifier
from sklearn.inspection import permutation_importance
from sklearn.model_selection import cross_val_score, train_test_split
from sklearn.tree import DecisionTreeClassifier, export_text

wine = load_wine(as_frame=True)
X_train, X_test, y_train, y_test = train_test_split(
    wine.data, wine.target, random_state=0, stratify=wine.target
)

# 나무 한 그루의 질문 들여다보기
tree = DecisionTreeClassifier(max_depth=2, random_state=0).fit(X_train, y_train)
print(export_text(tree, feature_names=list(X_train.columns)))

# 세 모델을 교차 검증으로 비교하기
models = {
    "나무 한 그루": DecisionTreeClassifier(random_state=0),
    "랜덤 포레스트": RandomForestClassifier(n_estimators=100, random_state=0),
    "그래디언트 부스팅": HistGradientBoostingClassifier(max_iter=50, random_state=0),
}
for name, model in models.items():
    scores = cross_val_score(model, X_train, y_train, cv=5)
    print(f"{name}: {scores.mean():.3f}")

# 어떤 열이 중요했나
forest = models["랜덤 포레스트"].fit(X_train, y_train)
print(f"테스트 정확도 {forest.score(X_test, y_test):.3f}")
shuffled = permutation_importance(forest, X_test, y_test, n_repeats=5, random_state=0)
importance = pd.DataFrame({
    "나눌 때 쓴 정도": forest.feature_importances_,
    "섞었을 때 떨어진 점수": shuffled.importances_mean,
}, index=X_train.columns).sort_values("나눌 때 쓴 정도", ascending=False)
display(importance.head(5).round(3))

importance["나눌 때 쓴 정도"].head(8).iloc[::-1].plot.barh(title="많이 쓴 열")
plt.tight_layout()
plt.show()
