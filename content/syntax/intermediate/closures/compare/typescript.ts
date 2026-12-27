const discount = (percent: number) => (price: number): number => (price * (100 - percent)) / 100;

function counter(): () => number {
  let count = 0;
  return () => ++count; // 바깥 변수를 바꾼다
}

const sale = discount(10);
console.log(sale(1000), sale(500));

const a = counter();
const b = counter(); // 서로 다른 count
a();
console.log(a(), b());

function once<T>(f: () => T): () => T { // 한 번만 계산하고 기억하기
  let cache: { value: T } | undefined;
  return () => (cache ??= { value: f() }).value;
}
const load = once(() => { console.log("계산"); return 42; });
console.log(load(), load());
