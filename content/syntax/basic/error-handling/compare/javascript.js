class NotEnoughError extends Error {
  constructor(short) {
    super(`잔액이 ${short} 부족합니다`);
    this.name = "NotEnoughError";
    this.short = short;
  }
}

function withdraw(balance, amount) {
  if (amount <= 0) throw new RangeError("금액은 0보다 커야 합니다");
  if (amount > balance) throw new NotEnoughError(amount - balance);
  return balance - amount;
}

for (const amount of [30, 200, -1]) {
  try {
    console.log(withdraw(100, amount));
  } catch (e) { // 종류별로 나누려면 instanceof로 확인한다
    if (e instanceof NotEnoughError) console.log(e.message, e.short);
    else console.log("잘못된 값:", e.message);
  } finally {
    console.log("-");
  }
}
