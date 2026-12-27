## pandas: 묶어서 집계하기

```python-ai run
import pandas as pd

df = pd.DataFrame({"team": ["x", "y", "x"], "score": [80, 95, 70]})
display(df.groupby("team", as_index=False).agg(avg=("score", "mean"), n=("score", "size")))

# 줄 수를 유지하려면 transform
df["diff"] = df["score"] - df.groupby("team")["score"].transform("mean")
display(df)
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

> 지금은 준비된 핵심 주제만 담았습니다. 주제가 늘어나면 이 요약도 함께 늘어납니다.
