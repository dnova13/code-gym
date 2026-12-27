class Account:
    def __init__(self, owner: str, balance: int = 0):  # 생성자
        self.owner = owner
        self.balance = balance

    def deposit(self, amount: int) -> None:
        if amount <= 0:
            raise ValueError("금액은 0보다 커야 합니다")
        self.balance += amount

    @classmethod
    def guest(cls) -> "Account":  # 객체 없이 부르는 메서드
        return cls("손님")

    def __str__(self) -> str:
        return f"{self.owner}: {self.balance}"

a = Account("kim", 100)
a.deposit(50)
print(a)
print(Account.guest())
