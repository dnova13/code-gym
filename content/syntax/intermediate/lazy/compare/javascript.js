function* fibonacci() {
  let [a, b] = [0, 1];
  while (true) {
    yield a; // 여기서 멈추고 값을 내준다
    [a, b] = [b, a + b];
  }
}

const it = fibonacci();
console.log(it.next(), it.next().value);

console.log(fibonacci().take(8).toArray()); // Node 22부터 바로 이어 쓸 수 있다
console.log(fibonacci().filter((n) => n % 2 === 0).drop(3).next().value);

const range = { // 직접 만든 반복 가능한 객체
  from: 1,
  to: 3,
  *[Symbol.iterator]() {
    for (let n = this.from; n <= this.to; n++) yield n;
  },
};
console.log([...range]);
