import math

import matplotlib.pyplot as plt
import torch


def attention(q, k, v, mask=None):
    score = q @ k.transpose(-2, -1) / math.sqrt(q.size(-1))
    if mask is not None:
        score = score.masked_fill(~mask, float("-inf"))  # 가릴 자리는 -∞
    weight = torch.softmax(score, dim=-1)
    return weight @ v, weight


words = ["나는", "사과를", "맛있게", "먹었다"]
torch.manual_seed(1)
x = torch.randn(4, 8)
q, k, v = (torch.nn.Linear(8, 8, bias=False)(x) for _ in range(3))

free = attention(q, k, v)[1]
causal = attention(q, k, v, torch.tril(torch.ones(4, 4, dtype=torch.bool)))[1]
print("줄마다 합", causal.sum(dim=-1).tolist())

fig, axes = plt.subplots(1, 2, figsize=(9, 4))
for ax, weight, title in zip(axes, [free, causal], ["모두 본다", "앞만 본다"]):
    ax.imshow(weight.detach(), cmap="Blues", vmin=0, vmax=1)
    ax.set_xticks(range(4), words)
    ax.set_yticks(range(4), words)
    ax.set_title(title)
plt.show()

# PyTorch에 들어 있는 것. 빠른 방법을 알아서 고른다
fast = torch.nn.functional.scaled_dot_product_attention(q, k, v, is_causal=True)
print(torch.allclose(fast, causal @ v, atol=1e-5))
