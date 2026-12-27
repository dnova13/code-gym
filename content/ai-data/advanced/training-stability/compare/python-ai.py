import matplotlib.pyplot as plt
import torch
from torch import nn

torch.manual_seed(0)
x = torch.randn(256, 10)
y = (x[:, :3].prod(dim=1, keepdim=True) * 5).tanh()


def train(lr, clip=None, schedule=False):
    torch.manual_seed(1)
    model = nn.Sequential(nn.Linear(10, 64), nn.Tanh(), nn.Linear(64, 64), nn.Tanh(), nn.Linear(64, 1))
    optimizer = torch.optim.SGD(model.parameters(), lr=lr)
    scheduler = torch.optim.lr_scheduler.CosineAnnealingLR(optimizer, T_max=300)
    history = []
    for step in range(300):
        loss = nn.functional.mse_loss(model(x), y)
        optimizer.zero_grad()
        loss.backward()
        if clip:
            nn.utils.clip_grad_norm_(model.parameters(), clip)  # backward와 step 사이
        optimizer.step()
        if schedule:
            scheduler.step()
        history.append(min(loss.item(), 5))
    return history


runs = {
    "학습률 0.01 (느리다)": train(0.01),
    "학습률 1.5 (출렁인다)": train(1.5),
    "1.5 + 자르기 + 줄이기": train(1.5, clip=0.5, schedule=True),
}
for name, history in runs.items():
    print(f"{name}: 마지막 손실 {history[-1]:.3f}")
    plt.plot(history, label=name)
plt.yscale("log")
plt.title("같은 모델, 다른 장치")
plt.legend()
plt.show()
