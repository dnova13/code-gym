import matplotlib.pyplot as plt
import torch
from torch import nn

torch.manual_seed(0)
x = torch.linspace(-1, 1, 64).unsqueeze(1)          # (64, 1)
y = 3 * x + 1 + torch.randn_like(x) * 0.1           # 정답: 기울기 3, 절편 1

model = nn.Linear(1, 1)
loss_fn = nn.MSELoss()
optimizer = torch.optim.SGD(model.parameters(), lr=0.1)

history = []
for epoch in range(100):
    pred = model(x)
    loss = loss_fn(pred, y)
    optimizer.zero_grad()
    loss.backward()
    optimizer.step()
    history.append(loss.item())

print(f"기울기 {model.weight.item():.2f}, 절편 {model.bias.item():.2f}")

plt.plot(history)
plt.title("손실이 줄어드는 모습")
plt.xlabel("반복")
plt.show()
