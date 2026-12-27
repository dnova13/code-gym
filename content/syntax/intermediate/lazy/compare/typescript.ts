function* fibonacci(): Generator<number> {
  let [a, b] = [0, 1];
  while (true) {
    yield a; // 여기서 멈추고 값을 내준다
    [a, b] = [b, a + b];
  }
}

function* take<T>(items: Iterable<T>, count: number): Generator<T> {
  if (count <= 0) return;
  for (const item of items) {
    yield item;
    if (--count === 0) return;
  }
}

class App {
  #config?: string;
  get config(): string { // 처음 읽을 때 한 번만 계산한다
    return (this.#config ??= this.#load());
  }
  #load(): string {
    console.log("설정 읽기");
    return "운영";
  }
}

const app = new App();
console.log("시작");
console.log(app.config, app.config);
console.log([...take(fibonacci(), 8)]);
