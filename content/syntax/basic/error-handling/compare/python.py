class NotEnoughError(Exception):
    def __init__(self, short: int):
        super().__init__(f"잔액이 {short} 부족합니다")
        self.short = short

def withdraw(balance: int, amount: int) -> int:
    if amount <= 0:
        raise ValueError("금액은 0보다 커야 합니다")
    if amount > balance:
        raise NotEnoughError(amount - balance)
    return balance - amount

for amount in [30, 200, -1]:
    try:
        left = withdraw(100, amount)
    except NotEnoughError as e:
        print(e, e.short)
    except (ValueError, TypeError) as e:  # 여러 개를 한 번에
        print("잘못된 값:", e)
    else:                                 # 예외가 없을 때만
        print(left)
    finally:
        print("-")
