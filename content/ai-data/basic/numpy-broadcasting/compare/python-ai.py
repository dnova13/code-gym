import numpy as np

a = np.array([[1, 2, 3], [4, 5, 6]])

# 브로드캐스팅: 작은 쪽이 늘어난다
print(a * 10)                       # 숫자 하나 → 모든 칸
print(a + np.array([10, 20, 30]))   # (3,) → 줄마다
print(a + np.array([[100], [200]]))  # (2, 1) → 칸마다

# 칸마다 평균 0으로 맞추기
print(a - a.mean(axis=0))

# 줄마다 합이 1이 되게. keepdims가 (2, 1) 모양을 지켜 준다
print((a / a.sum(axis=1, keepdims=True)).round(2))

# 조건으로 고르기
print(a[a % 2 == 0])
print(np.where(a > 3, a, 0))

# 범위로 고른 것은 원본을 들여다보는 창이다
window = a[0]
window[0] = 99
print(a[0])
