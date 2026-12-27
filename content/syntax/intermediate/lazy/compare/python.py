from functools import cached_property
from itertools import islice

def fibonacci():
    a, b = 0, 1
    while True:
        yield a  # 여기서 멈추고 값을 내준다
        a, b = b, a + b

class App:
    @cached_property  # 처음 읽을 때 한 번만 계산한다
    def config(self):
        print("설정 읽기")
        return "운영"

app = App()
print("시작")
print(app.config, app.config)

print(list(islice(fibonacci(), 8)))
print(next(n for n in fibonacci() if n > 50))

squares = (n * n for n in range(10**9))  # 리스트가 아니라 만들 준비만 한다
print(next(squares), next(squares), next(squares))
