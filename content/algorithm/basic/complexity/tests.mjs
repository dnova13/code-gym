/** 씨앗이 같으면 늘 같은 수가 나온다 */
function random(seed) {
  let state = seed;
  return (max) => {
    state = (state * 48271) % 2147483647;
    return state % max;
  };
}
const list = (length, make) => Array.from({ length }, (_, i) => make(i));
const show = (v) => (typeof v === "boolean" ? (v ? "yes" : "no") : Array.isArray(v) ? v.join(" ") : String(v));
/** 기댓값과 입력 줄들로 테스트 하나를 만든다 */
const test = (expected, ...rows) => ({ stdin: rows.map(show).join("\n") + "\n", expected: show(expected) + "\n" });

/** 소인수로 나눠 (지수 + 1)을 곱한다 */
function divisors(x) {
  let result = 1;
  for (let p = 2; p * p <= x; p++) {
    let power = 1;
    while (x % p === 0) {
      x /= p;
      power++;
    }
    result *= power;
  }
  return x > 1 ? result * 2 : result;
}
/** 뒤에서부터 가장 비싼 날을 기억한다 */
function trade(prices) {
  let [best, high] = [0, 0];
  for (const p of [...prices].reverse()) {
    best = Math.max(best, high - p);
    high = Math.max(high, p);
  }
  return best;
}
const tradeTest = (a) => test(trade(a), a.length, a);

/** 있는 번호를 집합에 담고 없는 번호를 찾는다 */
function missing(a) {
  const has = new Set(a);
  for (let i = 1; ; i++) if (!has.has(i)) return i;
}
const missingTest = (a) => test(missing(a), a.length, a);

export const tests = {
  divisors: () => [12, 1, 16, 97, 963761198400, 999999999989, 1000000000000].map((x) => test(divisors(x), x)),
  "best-trade"() {
    const r = random(11);
    return [
      tradeTest([7, 1, 5, 3, 6, 4]),
      tradeTest([5]),
      tradeTest([9, 7, 4, 1]),
      tradeTest([3, 10, 1, 7]),
      tradeTest(list(200000, () => 1 + r(1000000000))),
      tradeTest(list(200000, (i) => 200000 - i)),
    ];
  },
  "missing-number"() {
    const r = random(211);
    const without = (n, gone) => list(n + 1, (i) => i + 1).filter((x) => x !== gone);
    const mix = (a) => a.map((x) => [r(1000000), x]).sort((x, y) => x[0] - y[0]).map(([, x]) => x);
    return [
      missingTest([3, 1, 4]),
      missingTest([1]),
      missingTest([2]),
      missingTest(mix(without(200000, 123457))),
      missingTest(without(200000, 1)),
      missingTest(without(200000, 200001).reverse()),
    ];
  },
};
