import torch

# 기울기 구하기
x = torch.tensor(3.0, requires_grad=True)
y = x ** 2 + 2 * x      # 미분하면 2x + 2
y.backward()
print("기울기", x.grad.item())

# 여러 값을 한꺼번에
w = torch.tensor([1.0, -2.0], requires_grad=True)
loss = (w * torch.tensor([3.0, 4.0])).sum()
loss.backward()
print("w의 기울기", w.grad)

# 직접 경사 하강: (w - 5)²을 가장 작게
w = torch.tensor(0.0, requires_grad=True)
for step in range(50):
    loss = (w - 5) ** 2
    loss.backward()
    with torch.no_grad():     # 고치는 계산은 적지 않는다
        w -= 0.1 * w.grad
    w.grad.zero_()            # 다음을 위해 비운다
print("찾은 값", round(w.item(), 3))

# 적지 않기와 끊기
with torch.no_grad():
    print((w * 2).requires_grad)
print((w.detach() * 2).requires_grad)
