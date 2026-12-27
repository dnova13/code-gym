class Box<T> {
  constructor(readonly value: T) {}
  map<R>(f: (value: T) => R): Box<R> {
    return new Box(f(this.value));
  }
}

function byId<T extends { id: number }>(items: T[], id: number): T | undefined { // id가 있는 타입만
  return items.find((item) => item.id === id);
}

function pick<T, K extends keyof T>(obj: T, key: K): T[K] { // 있는 속성 이름만 받는다
  return obj[key];
}

type Result<T, E = Error> = { ok: true; value: T } | { ok: false; error: E }; // 기본 타입

console.log(new Box(3).map((n) => `숫자 ${n}`).value);
const user = byId([{ id: 1, name: "kim" }], 1); // name까지 기억한다
console.log(user?.name);
console.log(pick({ name: "kim", age: 20 }, "age").toFixed(1));
const r: Result<number> = { ok: true, value: 1 };
console.log(r);
