import torch
from torch import nn


class Net(nn.Module):
    def __init__(self, sizes, dropout=0.1):
        super().__init__()
        # 층이 여러 개면 ModuleList에 담는다. 그냥 리스트면 가중치를 찾지 못한다
        self.layers = nn.ModuleList(nn.Linear(a, b) for a, b in zip(sizes, sizes[1:]))
        self.dropout = nn.Dropout(dropout)

    def forward(self, x):
        for layer in self.layers[:-1]:
            x = self.dropout(torch.relu(layer(x)))
        return self.layers[-1](x)  # 마지막은 활성화 없이 점수 그대로


torch.manual_seed(0)
model = Net([4, 16, 8, 3])
print(model)

for name, weight in model.named_parameters():
    print(name, tuple(weight.shape))
print("가중치 수", sum(p.numel() for p in model.parameters()))

x = torch.randn(5, 4)
print(model(x).shape)

# 학습할 때와 평가할 때 드롭아웃이 다르다
model.eval()
print(torch.equal(model(x), model(x)))

# 순서대로만 지나가면 이걸로 충분하다
simple = nn.Sequential(nn.Linear(4, 16), nn.ReLU(), nn.Linear(16, 3))
print(simple(x).shape)
