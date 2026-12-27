## pandas: 고르고 거르기

```python-ai run
import pandas as pd

df = pd.DataFrame({"name": ["kim", "lee", "park"], "age": [20, 35, 41], "city": ["서울", "부산", "서울"]})
print(df.loc[(df["age"] >= 30) & (df["city"] == "서울"), "name"].tolist())  # and 대신 &, 괄호 꼭
print(df.iloc[0]["name"], df[df["name"].isin(["lee"])].shape)
df.loc[df["age"] > 40, "city"] = "대전"   # 고칠 때는 loc 한 번에
display(df.sort_values("age", ascending=False))
```

## pandas: 묶어서 집계하기

```python-ai run
import pandas as pd

df = pd.DataFrame({"team": ["x", "y", "x"], "score": [80, 95, 70]})
display(df.groupby("team", as_index=False).agg(avg=("score", "mean"), n=("score", "size")))

# 줄 수를 유지하려면 transform
df["diff"] = df["score"] - df.groupby("team")["score"].transform("mean")
display(df)
```

## pandas: 합치고 펼치기

```python-ai run
import pandas as pd

orders = pd.DataFrame({"user": [1, 1, 3], "month": ["1월", "2월", "1월"], "price": [100, 200, 50]})
users = pd.DataFrame({"user": [1, 2], "name": ["kim", "lee"]})
merged = orders.merge(users, on="user", how="left")   # 왼쪽 줄을 모두 남긴다. 없으면 NaN
display(merged)
display(orders.pivot_table(index="user", columns="month", values="price", aggfunc="sum", fill_value=0))
```

## PyTorch: 텐서

```python-ai run
import torch

a = torch.tensor([[1.0, 2.0, 3.0], [4.0, 5.0, 6.0]])
print(a.shape, a.dtype, a.sum(dim=0))      # axis 대신 dim
print((a @ a.T).shape, (a * a).shape)      # @는 행렬 곱, *는 자리마다
print(a.unsqueeze(0).shape, a.flatten().shape)
images = torch.zeros(8, 28, 28, 3)
print(images.permute(0, 3, 1, 2).shape)    # 순서 바꾸기는 reshape가 아니라 permute
print(torch.tensor([1, 2]).float().dtype)  # 계산하려면 종류를 맞춘다
```

## PyTorch: 학습 루프

```python-ai run
import torch
from torch import nn

x = torch.linspace(-1, 1, 32).unsqueeze(1)
y = 2 * x
model = nn.Linear(1, 1)
loss_fn = nn.MSELoss()
optimizer = torch.optim.SGD(model.parameters(), lr=0.1)

for _ in range(200):
    loss = loss_fn(model(x), y)  # 예측과 채점
    optimizer.zero_grad()        # 지우기 (안 하면 계속 더해진다)
    loss.backward()              # 기울기 계산
    optimizer.step()             # 고치기

with torch.no_grad():            # 평가할 때는 기울기 끄기
    print(model(torch.tensor([[3.0]])).item())
```
