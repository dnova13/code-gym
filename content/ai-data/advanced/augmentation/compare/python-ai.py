import matplotlib.pyplot as plt
import torch
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from torch import nn

digits = load_digits()  # 8×8 손글씨 숫자
x = torch.tensor(digits.images, dtype=torch.float32).unsqueeze(1) / 16
y = torch.tensor(digits.target)
# 학습 데이터가 100장뿐이라고 하자
train, test = train_test_split(torch.arange(len(x)), train_size=100, random_state=0, stratify=y)


def augment(images):
    """사진마다 따로 위아래, 좌우로 한 칸까지 옮기고 잡음을 넣는다"""
    n, _, h, w = images.shape
    wide = nn.functional.pad(images, (1, 1, 1, 1))
    tops, lefts = torch.randint(0, 3, (2, n)).tolist()
    moved = torch.stack([wide[i, :, t:t + h, l:l + w] for i, (t, l) in enumerate(zip(tops, lefts))])
    return moved + 0.05 * torch.randn_like(moved)


def run(use_augment):
    torch.manual_seed(0)
    model = nn.Sequential(
        nn.Conv2d(1, 16, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
        nn.Flatten(), nn.Linear(16 * 4 * 4, 64), nn.ReLU(), nn.Linear(64, 10),
    )
    optimizer = torch.optim.Adam(model.parameters(), lr=0.003)
    for _ in range(150):
        batch = augment(x[train]) if use_augment else x[train]  # 학습할 때만 바꾼다
        loss = nn.functional.cross_entropy(model(batch), y[train])
        optimizer.zero_grad()
        loss.backward()
        optimizer.step()
    model.eval()
    print("늘리기 씀" if use_augment else "그대로", f"- 마지막 학습 손실 {loss.item():.4f}")
    # 테스트에는 무작위를 넣지 않는다. 대신 모두 똑같이 한 칸 옮긴 것으로도 시험해 본다
    right = nn.functional.pad(x[test], (1, 0))[..., :-1]
    with torch.no_grad():
        for name, images in [("원래 자리", x[test]), ("오른쪽으로 한 칸", right)]:
            accuracy = (model(images).argmax(1) == y[test]).float().mean().item()
            print(f"  {name}: {accuracy:.3f}")


run(False)
run(True)

# 한 장이 어떻게 바뀌는지 눈으로 확인한다
torch.manual_seed(1)
same = x[train[:1]].expand(5, -1, -1, -1)
fig, axes = plt.subplots(1, 6, figsize=(9, 1.8))
for ax, image, title in zip(axes, [same[0], *augment(same)], ["원래", "1", "2", "3", "4", "5"]):
    ax.imshow(image[0], cmap="gray")
    ax.set_title(title)
    ax.axis("off")
plt.show()
