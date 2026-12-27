import time

import torch
from torch import nn

torch.manual_seed(0)
x = torch.randn(64, 32)
y = torch.randint(0, 3, (64,))


def build():
    torch.manual_seed(1)
    return nn.Sequential(nn.Linear(32, 256), nn.ReLU(), nn.Linear(256, 3))


loss_fn = nn.CrossEntropyLoss()

# 1. 한 번에 64개
whole = build()
loss_fn(whole(x), y).backward()

# 2. 16개씩 네 번. 기울기가 더해진다
pieces = build()
for part_x, part_y in zip(x.split(16), y.split(16)):
    (loss_fn(pieces(part_x), part_y) / 4).backward()  # 나눈 횟수로 나눈다

gap = max((a.grad - b.grad).abs().max().item() for a, b in zip(whole.parameters(), pieces.parameters()))
print(f"기울기의 가장 큰 차이 {gap:.1e}")

# 중간 결과의 크기는 묶음 크기에 비례한다
sizes = []
hook = whole[0].register_forward_hook(lambda layer, args, out: sizes.append(out.numel() * out.element_size()))
whole(x), whole(x[:16])
with torch.autocast("cpu", dtype=torch.bfloat16):  # 혼합 정밀도: 숫자 하나가 2바이트
    whole(x)
hook.remove()
print(f"첫 층의 결과: 64개 {sizes[0]:,}바이트, 16개 {sizes[1]:,}바이트, 64개 혼합 정밀도 {sizes[2]:,}바이트")

# 학습할 때 가중치 하나마다 필요한 메모리
count = sum(p.numel() for p in whole.parameters())
print(f"가중치 {count:,}개 → 가중치 {count * 4:,} + 기울기 {count * 4:,} + Adam {count * 8:,}바이트")

# 어디가 느린지 재기. 처음 한 번은 준비 시간이 섞이므로 뺀다
whole(x)
start = time.perf_counter()
for _ in range(100):
    with torch.inference_mode():
        whole(x)
print("100번 계산에 1초도 안 걸림:", time.perf_counter() - start < 1)
