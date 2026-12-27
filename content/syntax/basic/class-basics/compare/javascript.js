class Account {
  constructor(owner, balance = 0) {
    this.owner = owner;
    this.balance = balance;
  }

  deposit(amount) {
    if (amount <= 0) throw new Error("금액은 0보다 커야 합니다");
    this.balance += amount;
  }

  static guest() { // 객체 없이 부르는 메서드
    return new Account("손님");
  }

  toString() {
    return `${this.owner}: ${this.balance}`;
  }
}

const a = new Account("kim", 100);
a.deposit(50);
console.log(`${a}`);
console.log(`${Account.guest()}`);
