import numpy as np

a = np.arange(12).reshape(3, 4)  # 0부터 11까지를 3줄 4칸으로
print(a)
print("shape", a.shape, "숫자", a.size, "개")

# axis: 없어지는 방향
print("axis=0", a.sum(axis=0), "→", a.sum(axis=0).shape)
print("axis=1", a.sum(axis=1), "→", a.sum(axis=1).shape)

# 모양 바꾸기. -1은 알아서 계산하라는 뜻
print(a.reshape(2, -1).shape)
print(a.T.shape)
print(a[:, None].shape)

# 이어 붙이기와 쌓기
b = np.zeros((3, 4))
print("concatenate", np.concatenate([a, b]).shape)
print("stack", np.stack([a, b]).shape)
