import pandas as pd
from sklearn.compose import make_column_transformer
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

train = pd.DataFrame({
    "나이": [20, 30, None, 50, 45, 25],
    "도시": ["서울", "부산", "서울", "대전", "대전", "부산"],
    "구매": [0, 0, 0, 1, 1, 0],
})

# 열마다 다른 전처리
prepare = make_column_transformer(
    (make_pipeline(SimpleImputer(strategy="median"), StandardScaler()), ["나이"]),
    (OneHotEncoder(handle_unknown="ignore", sparse_output=False), ["도시"]),
)
table = prepare.fit_transform(train)
display(pd.DataFrame(table.round(2), columns=prepare.get_feature_names_out()))

# 전처리와 모델을 하나로
model = make_pipeline(prepare, LogisticRegression())
model.fit(train[["나이", "도시"]], train["구매"])

new = pd.DataFrame({"나이": [48, 22], "도시": ["대전", "제주"]})  # 제주는 처음 본다
print(model.predict(new))
