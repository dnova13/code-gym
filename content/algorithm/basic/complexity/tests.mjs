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
};
