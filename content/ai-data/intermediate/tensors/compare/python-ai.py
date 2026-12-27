import numpy as np
import torch

a = torch.arange(6, dtype=torch.float32).reshape(2, 3)
print(a)
print(a.shape, a.dtype, a.device)

print(a.sum(dim=0), a.mean(dim=1))       # axis 대신 dim
print(a * a)                              # 자리마다 곱하기
print(a @ a.T)                            # 행렬 곱: (2, 3) @ (3, 2) → (2, 2)

# 모양 바꾸기
x = torch.zeros(8, 28, 28, 3)             # 사진 8장. 색이 맨 뒤
print(x.permute(0, 3, 1, 2).shape)        # 색을 앞으로
print(x.flatten(1).shape)                 # 사진마다 한 줄로
print(torch.zeros(8, 1).squeeze(1).shape, torch.zeros(3).unsqueeze(0).shape)

# 넘파이와 오가기. 메모리를 함께 쓴다
n = np.ones(3)
t = torch.from_numpy(n)
n[0] = 5
print(t)

device = "cuda" if torch.cuda.is_available() else "cpu"
print(a.to(device).device)
