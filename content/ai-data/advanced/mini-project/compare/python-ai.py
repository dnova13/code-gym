import io

import joblib
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.dummy import DummyClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report
from sklearn.model_selection import cross_val_score, train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler


def make_csv(n=800):
    """연습용 데이터: 적게 오고 얼마 안 된 회원이 잘 그만둔다"""
    rng = np.random.default_rng(0)
    visits, months = rng.integers(0, 20, n), rng.integers(1, 48, n)
    plan = rng.choice(["basic", "Basic ", "pro", "PRO"], n)
    score = 1.5 - 0.3 * visits - 0.05 * months + 0.8 * np.char.startswith(np.char.lower(plan), "basic")
    quit_ = rng.random(n) < 1 / (1 + np.exp(-score))
    df = pd.DataFrame({"id": range(n), "visits": visits, "months": months, "plan": plan, "quit": quit_.astype(int)})
    df["visits"] = df["visits"].astype(str).mask(rng.random(n) < 0.05, "모름")
    return pd.concat([df, df.head(20)]).to_csv(index=False)


# 2. 살펴보기
raw = pd.read_csv(io.StringIO(make_csv()))
display(raw.head(3))
print(raw.shape, "중복", raw.duplicated().sum(), "요금제", raw["plan"].unique().tolist())


# 3. 정리하기: 한 줄만 보고 할 수 있는 일
def clean(df):
    df = df.drop_duplicates(subset="id").copy()
    df["plan"] = df["plan"].str.strip().str.lower()
    df["visits"] = pd.to_numeric(df["visits"], errors="coerce")
    return df


df = clean(raw)
print("빈 값", df["visits"].isna().sum(), "그만둔 비율", round(df["quit"].mean(), 3))

# 4. 나누기. 테스트는 마지막에 한 번만 본다
numbers, words = ["visits", "months"], ["plan"]
X_train, X_test, y_train, y_test = train_test_split(
    df[numbers + words], df["quit"], test_size=0.25, random_state=0, stratify=df["quit"]
)

# 5. 견주기: 전처리를 파이프라인에 넣어 두면 교차 검증 안에서도 새지 않는다
prepare = ColumnTransformer([
    ("numbers", make_pipeline(SimpleImputer(strategy="median"), StandardScaler()), numbers),
    ("words", OneHotEncoder(handle_unknown="ignore"), words),
])
models = {
    "기준": DummyClassifier(),
    "로지스틱 회귀": LogisticRegression(),
    "랜덤 포레스트": RandomForestClassifier(min_samples_leaf=5, random_state=0),
}
scores = {
    name: cross_val_score(make_pipeline(prepare, model), X_train, y_train, scoring="roc_auc").mean()
    for name, model in models.items()
}
print(pd.Series(scores).round(3))

# 6. 가장 좋은 것으로 마지막 시험
best = max(scores, key=scores.get)
final = make_pipeline(prepare, models[best]).fit(X_train, y_train)
print("고른 모델:", best)
print(classification_report(y_test, final.predict(X_test), target_names=["다님", "그만둠"]))

# 7. 전처리까지 통째로 저장하고, 새 회원에게 써 보기
joblib.dump(final, "model.joblib")
members = pd.DataFrame({"visits": [1, 15, None], "months": [2, 30, 12], "plan": ["basic", "pro", "family"]})
members["그만둘 확률"] = joblib.load("model.joblib").predict_proba(members)[:, 1].round(2)
display(members)

pd.Series(scores).plot.barh(title="교차 검증 점수(ROC AUC)", xlim=(0, 1))
plt.tight_layout()
plt.show()
