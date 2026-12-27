function logged<A extends unknown[], R>(name: string, f: (...args: A) => R): (...args: A) => R {
  return (...args) => { // 인자와 결과의 타입을 그대로 지킨다
    console.log(name, "시작", args);
    const result = f(...args);
    console.log(name, "끝", result);
    return result;
  };
}

const add = logged("add", (a: number, b: number) => a + b);
add(1, 2);

function traced<T, A extends unknown[], R>(method: (this: T, ...args: A) => R, context: ClassMethodDecoratorContext) {
  return function (this: T, ...args: A): R {
    console.log(`${String(context.name)} 호출`);
    return method.apply(this, args);
  };
}

class Cart {
  #items: string[] = [];
  @traced // 메서드 데코레이터
  add(item: string): number {
    return this.#items.push(item);
  }
}
console.log(new Cart().add("사과"));
