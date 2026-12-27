class Account:
    def __init__(self, owner: str):
        self.owner = owner
        self._memo = "내부용"   # 약속: 밖에서 쓰지 마세요
        self.__balance = 0      # 이름이 _Account__balance로 바뀐다

    @property
    def balance(self) -> int:   # 괄호 없이 읽는다. 쓰기는 막힌다
        return self.__balance

    def deposit(self, amount: int) -> None:
        self.__balance += amount

a = Account("kim")
a.deposit(100)
print(a.owner, a.balance, a._memo)
try:
    a.balance = 0
except AttributeError:
    print("바꿀 수 없음")
print(a._Account__balance)      # 마음먹으면 볼 수 있다
