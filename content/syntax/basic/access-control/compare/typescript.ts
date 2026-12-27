class Account {
  #balance = 0; // 실행할 때도 막힌다
  private memo = "내부용"; // 컴파일할 때만 막힌다
  protected level = 1;

  constructor(public readonly owner: string) {}

  get balance(): number { // 읽기만 열어 준다
    return this.#balance;
  }

  deposit(amount: number): void {
    this.#balance += amount;
  }

  describe(): string {
    return `${this.owner} ${this.memo} ${this.level}`;
  }
}

const a = new Account("kim");
a.deposit(100);
// a.memo;  // 컴파일 에러
console.log(a.balance, a.describe());
console.log(Object.keys(a)); // private은 보이고 #은 보이지 않는다
