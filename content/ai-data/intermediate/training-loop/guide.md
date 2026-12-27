**모델이 틀린 만큼 조금씩 고치는 일을 반복하는 것.** PyTorch는 이 반복문을 직접 씁니다.

## 동작 원리

```text
┌─> 1. 예측      pred = model(x)
│   2. 채점      loss = loss_fn(pred, y)      얼마나 틀렸나
│   3. 지우기    optimizer.zero_grad()        지난번 기울기 비우기
│   4. 원인 찾기  loss.backward()              가중치마다 책임(기울기) 계산
└── 5. 고치기    optimizer.step()             기울기 반대 방향으로 조금 이동
```

산에서 안개 속을 내려가는 것과 비슷합니다. `backward`는 발밑의 기울기를 재고, `step`은 내려가는 쪽으로 한 걸음 옮깁니다. 한 걸음의 크기가 **학습률(lr)** 입니다.

## 왜 zero_grad가 필요한가

PyTorch는 기울기를 **덮어쓰지 않고 더합니다**. 비우지 않으면 지난번 방향까지 섞여 엉뚱한 곳으로 갑니다.

```python-ai run
import torch

w = torch.tensor(1.0, requires_grad=True)
for i in range(3):
    loss = w * 2
    loss.backward()
    print(w.grad.item())  # 항상 2여야 하는데 2, 4, 6
```

## 평가할 때

```text
model.eval()              드롭아웃 등을 평가 방식으로
with torch.no_grad():     기울기 계산 끄기 (빠르고 메모리도 덜 씀)
    pred = model(x)
```

다시 학습할 때는 `model.train()`을 부릅니다.

## 자주 하는 실수

- **`zero_grad()`를 빼먹습니다.** 에러 없이 학습만 이상해집니다.
- **모양이 다른데도 계산이 됩니다.** `pred`가 `(8, 1)`, `y`가 `(8,)`이면 `(8, 8)`로 늘어나 엉뚱한 손실이 나옵니다.
- **`CrossEntropyLoss` 앞에 `softmax`를 또 넣습니다.** 이미 안에 들어 있습니다.
- **손실을 모을 때 `loss.item()`을 쓰지 않습니다.** 계산 기록이 계속 쌓여 메모리가 늘어납니다.
- **학습률이 너무 크면 손실이 커지고, 너무 작으면 거의 줄지 않습니다.**
