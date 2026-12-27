class Account {
  // 생성자 인자에 public, private을 붙이면 속성이 자동으로 생긴다
  constructor(
    public readonly owner: string,
    private balance: number = 0,
  ) {}

  deposit(amount: number): void {
    if (amount <= 0) throw new Error("금액은 0보다 커야 합니다");
    this.balance += amount;
  }

  static guest(): Account { // 객체 없이 부르는 메서드
    return new Account("손님");
  }

  toString(): string {
    return `${this.owner}: ${this.balance}`;
  }
}

const a = new Account("kim", 100);
a.deposit(50);
console.log(`${a}`);
console.log(`${Account.guest()}`);
