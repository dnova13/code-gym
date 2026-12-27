const cache = new WeakMap(); // 객체가 사라지면 기억한 값도 사라진다
let runs = 0;

function total(order) {
  if (cache.has(order)) return cache.get(order);
  runs++;
  const sum = order.items.reduce((a, b) => a + b, 0);
  cache.set(order, sum);
  return sum;
}

const order = { items: [1, 2, 3] };
console.log(total(order), total(order), runs);
console.log(total({ items: [1, 2, 3] }), runs); // 다른 객체라 다시 계산한다

const seen = new WeakSet(); // 이미 본 객체인지 표시한다
function size(node) {
  if (typeof node !== "object" || node === null || seen.has(node)) return 0;
  seen.add(node);
  return 1 + Object.values(node).reduce((n, child) => n + size(child), 0);
}
const a = { name: "a" };
a.self = a; // 자기를 가리켜도 끝난다
a.child = { parent: a };
console.log(size(a));

try {
  cache.set("글자", 1);
} catch (e) {
  console.log(e.name);
}
console.log(cache.size, new WeakRef(order).deref() === order);
