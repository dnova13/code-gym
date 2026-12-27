import json
import time

import torch
from sklearn.datasets import load_iris
from torch import nn

torch.manual_seed(0)
iris = load_iris()
x = torch.tensor(iris.data, dtype=torch.float32)
y = torch.tensor(iris.target)
mean, std = x.mean(0), x.std(0)


def build():
    return nn.Sequential(nn.Linear(4, 16), nn.ReLU(), nn.Dropout(0.3), nn.Linear(16, 3))


model = build()
optimizer = torch.optim.Adam(model.parameters(), lr=0.01)
for _ in range(200):
    loss = nn.functional.cross_entropy(model((x - mean) / std), y)
    optimizer.zero_grad()
    loss.backward()
    optimizer.step()

# 가중치와 전처리를 함께 저장한다
torch.save({"model": model.state_dict(), "mean": mean, "std": std}, "iris.pt")
with open("names.json", "w") as f:
    json.dump(iris.target_names.tolist(), f)


class Predictor:
    """서버가 켜질 때 한 번 만들고, 요청마다 부른다"""

    def __init__(self):
        saved = torch.load("iris.pt", weights_only=True)
        self.mean, self.std = saved["mean"], saved["std"]
        self.model = build()
        self.model.load_state_dict(saved["model"])
        self.model.eval()  # 드롭아웃 끄기
        with open("names.json") as f:
            self.names = json.load(f)

    @torch.inference_mode()  # 기울기를 적지 않는다
    def __call__(self, rows):
        x = (torch.tensor(rows, dtype=torch.float32) - self.mean) / self.std
        chance = torch.softmax(self.model(x), dim=1)
        best = chance.max(dim=1)
        return [(self.names[i], round(p, 2)) for p, i in zip(best.values.tolist(), best.indices.tolist())]


predict = Predictor()
print(predict([[5.1, 3.5, 1.4, 0.2], [6.7, 3.0, 5.2, 2.3]]))

start = time.perf_counter()
for _ in range(100):
    predict([[5.1, 3.5, 1.4, 0.2]])
print("한 번에 1초도 걸리지 않음", time.perf_counter() - start < 100)
