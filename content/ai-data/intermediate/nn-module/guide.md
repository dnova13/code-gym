**모델을 만드는 틀.** `nn.Module`을 물려받아 `__init__`에 **층**을 만들고 `forward`에 **지나가는 순서**를 적습니다.

```python-ai run
import torch
from torch import nn


class Net(nn.Module):
    def __init__(self):
        super().__init__()             # 잊으면 오류가 난다
        self.hidden = nn.Linear(4, 8)  # 층 만들기
        self.out = nn.Linear(8, 3)

    def forward(self, x):              # 지나가는 순서
        x = torch.relu(self.hidden(x))
        return self.out(x)


model = Net()
print(model(torch.zeros(5, 4)).shape)  # forward가 아니라 model(x)로 부른다
print(sum(p.numel() for p in model.parameters()))
```

## 자동으로 해 주는 일

`self.이름 = 층`으로 담으면 다음이 됩니다.

- `model.parameters()`에 가중치가 모두 모입니다. 최적화 도구가 이것을 받습니다.
- `model.to("cuda")`가 모든 가중치를 옮깁니다.
- `model.state_dict()`로 저장합니다.
- `model.train()`과 `model.eval()`이 안쪽 층까지 전해집니다.

## 순서대로만 지나가면

```text
model = nn.Sequential(nn.Linear(4, 8), nn.ReLU(), nn.Linear(8, 3))
```

갈라지거나 건너뛰는 길이 있으면 클래스로 씁니다.

## 자주 쓰는 층

| 층 | 하는 일 | 가중치 수 |
|---|---|---|
| `nn.Linear(a, b)` | 모두 잇기 | a × b + b |
| `nn.Conv2d(a, b, 3)` | 사진에서 무늬 찾기 | a × b × 9 + b |
| `nn.Embedding(n, d)` | 번호를 벡터로 | n × d |
| `nn.ReLU()` | 음수를 0으로. 곡선을 배울 수 있게 한다 | 0 |
| `nn.Dropout(0.5)` | 학습할 때 일부 끄기 | 0 |

`Linear` 사이에 활성화 함수(`ReLU`)가 없으면, 몇 층을 쌓아도 한 층과 같습니다.

## 자주 하는 실수

- **층을 파이썬 리스트에 담습니다.** 가중치를 찾지 못해 배우지 않습니다. `nn.ModuleList`를 씁니다.
- **`forward`에서 층을 만듭니다.** 부를 때마다 새 가중치가 됩니다.
- **`model.forward(x)`로 부릅니다.** `model(x)`여야 등록된 훅까지 실행됩니다.
- **앞 층의 나가는 수와 뒤 층의 들어오는 수가 다릅니다.**
