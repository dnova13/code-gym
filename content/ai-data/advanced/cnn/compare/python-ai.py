import torch
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from torch import nn

torch.manual_seed(0)
digits = load_digits()  # 8×8 손글씨 숫자
x = torch.tensor(digits.images, dtype=torch.float32).unsqueeze(1) / 16  # (장수, 1, 8, 8)
y = torch.tensor(digits.target)
train, test = train_test_split(torch.arange(len(x)), test_size=0.2, random_state=0, stratify=y)

model = nn.Sequential(
    nn.Conv2d(1, 16, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),   # 8×8 → 4×4
    nn.Conv2d(16, 32, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),  # 4×4 → 2×2
    nn.Flatten(),
    nn.Linear(32 * 2 * 2, 10),
)

# 층마다 모양이 어떻게 변하나
h = x[:1]
for layer in model:
    h = layer(h)
    print(f"{type(layer).__name__:10} {tuple(h.shape)}")

optimizer = torch.optim.Adam(model.parameters(), lr=0.01)
for epoch in range(8):
    for part in train[torch.randperm(len(train))].split(64):
        loss = nn.functional.cross_entropy(model(x[part]), y[part])
        optimizer.zero_grad()
        loss.backward()
        optimizer.step()

model.eval()
with torch.no_grad():
    right = (model(x[test]).argmax(1) == y[test]).float().mean()
print(f"테스트 정확도 {right:.3f}")
