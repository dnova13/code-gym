**`Dataset`은 "몇 번째 데이터를 달라"에 답하고, `DataLoader`는 그것을 묶음으로 섞어서 내줍니다.** 데이터가 메모리보다 커도 배울 수 있게 해 줍니다.

## 묶음(배치)으로 배우는 이유

| 한 번에 넣는 양 | 좋은 점 | 나쁜 점 |
|---|---|---|
| 전체 | 방향이 정확하다 | 메모리가 모자라고, 한 걸음이 느리다 |
| 하나씩 | 메모리를 적게 쓴다 | 방향이 흔들리고, GPU가 논다 |
| **32 ~ 256개** | 둘의 가운데 | |

전체 데이터를 한 번 다 보는 것을 **에폭**이라고 합니다. 데이터 1000개, 배치 100이면 한 에폭은 10걸음입니다.

## Dataset 만들기

메서드 두 개면 됩니다.

```python-ai run
import torch
from torch.utils.data import DataLoader, Dataset


class Squares(Dataset):
    def __len__(self):          # 모두 몇 개
        return 10

    def __getitem__(self, i):   # i번째 하나
        return torch.tensor([float(i)]), i * i


loader = DataLoader(Squares(), batch_size=4)
for x, y in loader:
    print(x.shape, y)  # 하나씩 준 것을 알아서 쌓아 준다
```

이미 텐서로 있다면 `TensorDataset(x, y)`로 충분합니다.

## DataLoader의 인자

| 인자 | 뜻 |
|---|---|
| `batch_size` | 한 묶음의 크기 |
| `shuffle=True` | 에폭마다 섞는다. **학습할 때만** |
| `drop_last=True` | 모자란 마지막 묶음을 버린다 |
| `num_workers=4` | 여러 프로세스가 미리 읽어 둔다 |
| `collate_fn` | 묶는 방법을 직접 정한다. 길이가 다른 문장 등 |

## 자주 하는 실수

- **학습 데이터를 섞지 않습니다.** 종류별로 정렬된 데이터면 거의 배우지 못합니다.
- **`__init__`에서 모든 사진을 읽습니다.** 파일 이름만 들고 있다가 `__getitem__`에서 읽습니다.
- **마지막 묶음의 크기가 다르다는 것을 잊습니다.** 손실의 평균을 낼 때 `loss.item() * len(x)`로 더합니다.
- **길이가 다른 것을 그대로 돌려줍니다.** 쌓을 수 없어 오류가 납니다.
