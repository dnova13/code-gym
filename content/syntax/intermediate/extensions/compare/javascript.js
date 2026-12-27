const logged = (name, f) => (...args) => { // 함수를 받아 새 함수를 돌려준다
  console.log(name, "시작", args);
  const result = f(...args);
  console.log(name, "끝", result);
  return result;
};

const add = logged("add", (a, b) => a + b);
add(1, 2);

const pipe = (...fns) => (x) => fns.reduce((v, f) => f(v), x); // 차례로 통과시키기
const slug = pipe((s) => s.trim(), (s) => s.toLowerCase(), (s) => s.replaceAll(" ", "-"));
console.log(slug("  Hello World "));

const cart = { items: [], add(item) { return this.items.push(item); } };
const original = cart.add;
cart.add = function (...args) { // 메서드를 감쌀 때는 this를 지킨다
  console.log("담기", args[0]);
  return original.apply(this, args);
};
console.log(cart.add("사과"));
