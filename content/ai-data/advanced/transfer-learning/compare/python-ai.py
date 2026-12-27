import copy

import torch
from sklearn.datasets import load_digits
from torch import nn

torch.manual_seed(0)
digits = load_digits()
x = torch.tensor(digits.data, dtype=torch.float32) / 16
y = torch.tensor(digits.target)


class Net(nn.Module):
    def __init__(self, classes):
        super().__init__()
        self.body = nn.Sequential(nn.Linear(64, 64), nn.ReLU(), nn.Linear(64, 32), nn.ReLU())
        self.head = nn.Linear(32, classes)

    def forward(self, x):
        return self.head(self.body(x))


def fit(model, x, y, steps):
    weights = [p for p in model.parameters() if p.requires_grad]  # 얼지 않은 것만
    optimizer = torch.optim.Adam(weights, lr=0.01)
    for _ in range(steps):
        loss = nn.functional.cross_entropy(model(x), y)
        optimizer.zero_grad()
        loss.backward()
        optimizer.step()


# 1. 많은 데이터(0~6)로 먼저 배운 모델
many = y < 7
base = Net(7)
fit(base, x[many], y[many], 200)

# 2. 새 문제: 7, 8, 9를 숫자마다 4장만 보고 구별하기
new_x, new_y = x[~many], y[~many] - 7
few = torch.cat([(new_y == c).nonzero().ravel()[:4] for c in range(3)])
rest = torch.ones(len(new_y), dtype=torch.bool)
rest[few] = False

moved = copy.deepcopy(base)
for p in moved.parameters():
    p.requires_grad = False          # 얼리기
moved.head = nn.Linear(32, 3)        # 머리만 새로
fit(moved, new_x[few], new_y[few], 100)

fresh = Net(3)                       # 처음부터 배우는 모델
fit(fresh, new_x[few], new_y[few], 100)

for name, model in [("가져온 모델", moved), ("처음부터", fresh)]:
    with torch.no_grad():
        right = (model(new_x[rest]).argmax(1) == new_y[rest]).float().mean()
    count = sum(p.numel() for p in model.parameters() if p.requires_grad)
    print(f"{name}: 정확도 {right:.2f}, 배운 가중치 {count}개")
