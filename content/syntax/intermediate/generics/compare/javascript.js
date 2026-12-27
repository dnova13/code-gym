// 타입을 적지 않으므로 아무 값이나 담을 수 있다
class Box {
  constructor(value) {
    this.value = value;
  }
  map(f) {
    return new Box(f(this.value));
  }
}

function biggest(items) { // 비교할 수 없는 값이 와도 막아 주지 않는다
  let best = items[0];
  for (const item of items) if (item > best) best = item;
  return best;
}

console.log(new Box(3).map((n) => `숫자 ${n}`).value);
console.log(biggest([3, 9, 4]), biggest(["b", "a"]), biggest([3, "x", 9]));

// 편집기가 도와주게 하려면 주석으로 적는다
/**
 * @template T
 * @param {T[]} items
 * @returns {T | undefined}
 */
const last = (items) => items.at(-1);
console.log(last([1, 2]));
