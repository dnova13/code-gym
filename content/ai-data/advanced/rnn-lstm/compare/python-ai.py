import matplotlib.pyplot as plt
import torch
from torch import nn

torch.manual_seed(0)
wave = torch.sin(torch.arange(400) * 0.1)

# 앞의 20개를 보고 다음 하나를 맞힌다
size = 20
x = torch.stack([wave[i : i + size] for i in range(len(wave) - size)]).unsqueeze(-1)  # (380, 20, 1)
y = wave[size:]


class Next(nn.Module):
    def __init__(self):
        super().__init__()
        self.lstm = nn.LSTM(input_size=1, hidden_size=16, batch_first=True)
        self.out = nn.Linear(16, 1)

    def forward(self, x):
        _, (h, _) = self.lstm(x)          # 마지막 기억만 쓴다
        return self.out(h[-1]).squeeze(1)


model = Next()
optimizer = torch.optim.Adam(model.parameters(), lr=0.01)
for epoch in range(60):
    loss = nn.functional.mse_loss(model(x[:300]), y[:300])
    optimizer.zero_grad()
    loss.backward()
    nn.utils.clip_grad_norm_(model.parameters(), 1.0)
    optimizer.step()

with torch.no_grad():
    guess = model(x[300:])
print(f"못 본 구간의 오차 {nn.functional.mse_loss(guess, y[300:]):.4f}")

plt.plot(y[300:], label="실제")
plt.plot(guess, "--", label="예측")
plt.title("다음 값 맞히기")
plt.legend()
plt.show()
