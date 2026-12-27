class Account {
  #balance = 0; // 클래스 밖에서는 문법 에러
  #record(text) { // 비공개 메서드
    this.history = [...(this.history ?? []), text];
  }

  constructor(owner) {
    this.owner = owner;
  }

  get balance() { // 읽기만 열어 준다
    return this.#balance;
  }

  deposit(amount) {
    this.#balance += amount;
    this.#record(`입금 ${amount}`);
  }
}

const a = new Account("kim");
a.deposit(100);
console.log(a.owner, a.balance, a.history);
console.log(Object.keys(a)); // #balance는 보이지 않는다
