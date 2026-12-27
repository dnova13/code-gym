**텐서는 GPU에서도 계산할 수 있고, 기울기를 기억할 수 있는 배열입니다.** 넘파이 배열과 거의 똑같이 씁니다.

## 만들기

```python-ai run
import torch

a = torch.tensor([[1.0, 2.0], [3.0, 4.0]])
print(a.shape, a.dtype)
print(torch.zeros(2, 3).shape, torch.arange(3), torch.randn(2).shape)
print(a[0], a[:, 1], a.sum(dim=0))  # 넘파이의 axis가 여기서는 dim
print(a.sum().item())               # 숫자 하나는 item()으로 꺼낸다
```

| 넘파이 | PyTorch |
|---|---|
| `axis=0` | `dim=0` |
| `a.astype(float)` | `a.float()` |
| `np.concatenate` | `torch.cat` |
| `a.reshape(...)` | `a.reshape(...)`, `a.view(...)` |
| `a.transpose(0, 2, 1)` | `a.permute(0, 2, 1)` |

## 꼭 맞아야 하는 세 가지

두 텐서를 계산하려면 셋이 맞아야 합니다. 오류가 나면 이 셋부터 출력해 봅니다.

| | 확인 | 바꾸기 |
|---|---|---|
| 모양 | `a.shape` | `reshape`, `unsqueeze`, `permute` |
| 종류 | `a.dtype` | `.float()`, `.long()` |
| 장치 | `a.device` | `.to("cuda")` |

가중치는 `float32`이고, 종류 번호(정답)는 `int64`(`long`)여야 합니다.

## 모양 바꾸기

| 하고 싶은 일 | 코드 | 예 |
|---|---|---|
| 크기 1인 방향 넣기 | `x.unsqueeze(0)` | `(3,)` → `(1, 3)` |
| 크기 1인 방향 빼기 | `x.squeeze(1)` | `(8, 1)` → `(8,)` |
| 순서 바꾸기 | `x.permute(0, 3, 1, 2)` | `(N, H, W, C)` → `(N, C, H, W)` |
| 펴기 | `x.flatten(1)` | `(N, 3, 4)` → `(N, 12)` |

## 행렬 곱

`(a, b) @ (b, c)` → `(a, c)`. 가운데가 같아야 하고, 가운데는 없어집니다. 앞에 묶음 방향이 있으면 묶음마다 따로 곱합니다.

## 자주 하는 실수

- **`*`와 `@`를 헷갈립니다.** `*`는 자리마다 곱하고, `@`는 행렬 곱입니다.
- **순서를 바꾸려고 `reshape`를 씁니다.** 모양은 맞아도 사진이 뒤섞입니다. `permute`입니다.
- **정수 텐서를 그대로 넣습니다.** `.float()`가 필요합니다.
- **`squeeze()`를 그냥 부릅니다.** 묶음이 1개일 때 그 방향까지 없어집니다. `squeeze(1)`처럼 자리를 적습니다.
