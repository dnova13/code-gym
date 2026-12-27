import torch
from torch import nn


class Block(nn.Module):
    def __init__(self, dim, heads):
        super().__init__()
        self.norm1, self.norm2 = nn.LayerNorm(dim), nn.LayerNorm(dim)
        self.attention = nn.MultiheadAttention(dim, heads, batch_first=True)
        self.think = nn.Sequential(nn.Linear(dim, 4 * dim), nn.GELU(), nn.Linear(4 * dim, dim))

    def forward(self, x):
        hide = torch.ones(x.size(1), x.size(1), dtype=torch.bool).triu(1)  # True: 가릴 자리(뒤)
        h = self.norm1(x)
        x = x + self.attention(h, h, h, attn_mask=hide, need_weights=False)[0]  # 서로 보기
        return x + self.think(self.norm2(x))                                    # 혼자 생각하기


class TinyGPT(nn.Module):
    def __init__(self, vocab, length, dim=32, heads=4, depth=2):
        super().__init__()
        self.word = nn.Embedding(vocab, dim)
        self.place = nn.Embedding(length, dim)  # 자리 정보
        self.blocks = nn.Sequential(*[Block(dim, heads) for _ in range(depth)])
        self.norm, self.out = nn.LayerNorm(dim), nn.Linear(dim, vocab)

    def forward(self, ids):
        x = self.word(ids) + self.place(torch.arange(ids.size(1)))
        return self.out(self.norm(self.blocks(x)))  # 자리마다 다음 글자의 점수


torch.manual_seed(0)
text = "나는 밥을 먹고 나는 물을 마시고 나는 잠을 잔다. "
chars = sorted(set(text))
ids = torch.tensor([chars.index(c) for c in text * 2])
size = 16
x = torch.stack([ids[i : i + size] for i in range(len(text))])
y = torch.stack([ids[i + 1 : i + size + 1] for i in range(len(text))])  # 한 칸 뒤가 정답

model = TinyGPT(len(chars), size)
optimizer = torch.optim.AdamW(model.parameters(), lr=3e-3)
for step in range(150):
    loss = nn.functional.cross_entropy(model(x).flatten(0, 1), y.flatten())
    optimizer.zero_grad()
    loss.backward()
    optimizer.step()
print(f"손실 {loss.item():.3f}")

# 한 글자씩 이어 쓰기
model.eval()
written = [chars.index(c) for c in "나는 밥"]
with torch.no_grad():
    for _ in range(22):
        score = model(torch.tensor([written[-size:]]))[0, -1]
        written.append(score.argmax().item())
print("".join(chars[i] for i in written))
