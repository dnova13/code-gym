import matplotlib.pyplot as plt
import torch
from torch import nn

torch.manual_seed(0)
words = ["고양이", "강아지", "먹는다", "잔다", "버스", "택시", "달린다", "멈춘다"]
# 함께 나오는 짝: 동물은 먹고 자고, 차는 달리고 멈춘다
pairs = [(a, b) for a in (0, 1) for b in (2, 3)] + [(a, b) for a in (4, 5) for b in (6, 7)]
x = torch.tensor([a for a, b in pairs])
y = torch.tensor([b for a, b in pairs])

table = nn.Embedding(len(words), 2)      # 그릴 수 있게 숫자 2개로
out = nn.Linear(2, len(words))
optimizer = torch.optim.Adam([*table.parameters(), *out.parameters()], lr=0.05)
for step in range(300):                  # 단어를 보고 함께 나올 단어 맞히기
    loss = nn.functional.cross_entropy(out(table(x)), y)
    optimizer.zero_grad()
    loss.backward()
    optimizer.step()

v = table.weight.detach()
same = nn.functional.cosine_similarity
print(f"고양이-강아지 {same(v[0], v[1], dim=0):.2f}")
print(f"고양이-버스 {same(v[0], v[4], dim=0):.2f}")

for i in (0, 1, 4, 5):
    plt.scatter(*v[i])
    plt.annotate(words[i], v[i])
plt.title("비슷하게 쓰이는 단어는 가까이 놓인다")
plt.margins(0.2)
plt.show()
