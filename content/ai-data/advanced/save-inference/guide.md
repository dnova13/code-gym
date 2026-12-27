**배운 가중치를 파일로 저장하고, 나중에 불러와 답만 구하는 것.** 답을 구하는 일을 추론(inference)이라고 합니다.

## 저장하고 불러오기

모델 전체가 아니라 **가중치만** 저장합니다. `state_dict`는 이름과 텐서의 딕셔너리입니다.

```python-ai run
import torch
from torch import nn


def build():
    return nn.Sequential(nn.Linear(4, 8), nn.ReLU(), nn.Linear(8, 3))


model = build()
torch.save(model.state_dict(), "model.pt")

loaded = build()  # 같은 모양을 먼저 만들고
loaded.load_state_dict(torch.load("model.pt", weights_only=True))  # 가중치를 채운다
x = torch.randn(1, 4)
print(torch.equal(model(x), loaded(x)))
```

`weights_only=True`는 가중치만 읽습니다. 받은 파일에 나쁜 코드가 들어 있어도 실행되지 않습니다.

## 추론할 때의 세 가지

```text
model.eval()                 드롭아웃 끄기, BatchNorm은 모아 둔 평균 쓰기
with torch.inference_mode(): 기울기 기록 끄기 (no_grad보다 조금 더 빠르다)
    점수 = model(x)
확률 = softmax(점수)          필요하면 확률로
```

## 이어서 가르치려면

가중치만으로는 모자랍니다. 최적화 도구에도 기억이 있습니다.

```text
torch.save({"model": model.state_dict(), "optimizer": optimizer.state_dict(), "epoch": 7}, "last.pt")
```

## 내보내는 형식

| 형식 | 쓰는 때 |
|---|---|
| `state_dict` (`.pt`) | PyTorch에서 다시 쓸 때 |
| `safetensors` | 남에게 줄 때. 코드가 들어갈 수 없다 |
| ONNX | 다른 언어나 기기에서 돌릴 때 |
| `joblib` | scikit-learn 모델 |

**전처리도 함께 저장합니다.** 평균과 표준편차, 종류의 이름, 단어 번호표가 없으면 모델이 있어도 쓸 수 없습니다.

## 자주 하는 실수

- **`eval()`을 빼먹습니다.** 같은 입력에 매번 다른 답이 나옵니다.
- **GPU에서 저장한 것을 CPU에서 그냥 읽습니다.** `map_location="cpu"`를 줍니다.
- **요청마다 모델을 불러옵니다.** 서버가 켜질 때 한 번만 읽습니다.
- **추론 뒤 이어서 가르칠 때 `train()`을 잊습니다.**
