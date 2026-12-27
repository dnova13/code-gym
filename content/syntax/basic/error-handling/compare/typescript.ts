class NotEnoughError extends Error {
  constructor(readonly short: number) {
    super(`잔액이 ${short} 부족합니다`);
    this.name = "NotEnoughError";
  }
}

function withdraw(balance: number, amount: number): number {
  if (amount <= 0) throw new RangeError("금액은 0보다 커야 합니다");
  if (amount > balance) throw new NotEnoughError(amount - balance);
  return balance - amount;
}

for (const amount of [30, 200, -1]) {
  try {
    console.log(withdraw(100, amount));
  } catch (e) { // e는 unknown이라 확인이 필요하다
    if (e instanceof NotEnoughError) console.log(e.message, e.short);
    else if (e instanceof Error) console.log("잘못된 값:", e.message);
    else throw e; // 모르는 것은 다시 던진다
  } finally {
    console.log("-");
  }
}
