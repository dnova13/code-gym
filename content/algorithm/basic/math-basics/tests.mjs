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

/** 소인수로 나눠 지수가 큰 쪽을 곱한다 */
function lcm(a, b) {
  let result = 1;
  for (let p = 2; p * p <= Math.max(a, b); p++) {
    while (a % p === 0 || b % p === 0) {
      if (a % p === 0) a /= p;
      if (b % p === 0) b /= p;
      result *= p;
    }
  }
  return a === b ? result * a : result * a * b;
}
/** 홀수만 √n까지의 소수로 나눠 본다 */
function primes(n) {
  const small = [];
  let count = n >= 2 ? 1 : 0;
  for (let x = 3; x <= n; x += 2) {
    let prime = true;
    for (const p of small) {
      if (p * p > x) break;
      if (x % p === 0) {
        prime = false;
        break;
      }
    }
    if (!prime) continue;
    count++;
    if (x * x <= n) small.push(x);
  }
  return count;
}
const power = (a, b, m) => {
  let result = 1n % BigInt(m);
  for (const bit of b.toString(2)) {
    result = (result * result) % BigInt(m);
    if (bit === "1") result = (result * BigInt(a)) % BigInt(m);
  }
  return Number(result);
};

export const tests = {
  gears() {
    return [[8, 12], [1, 1], [7, 7], [5, 9], [90000000, 1], [89999999, 90000000], [60000000, 90000000], [67108864, 86093442]].map(
      ([a, b]) => test(lcm(a, b), [a, b]),
    );
  },
  "count-primes"() {
    return [10, 1, 2, 3, 100, 1369, 1000000, 2000000].map((n) => test(primes(n), n));
  },
  "power-mod"() {
    return [
      [3, 4, 5], [2, 10, 1000], [7, 0, 13], [5, 0, 1], [10, 3, 10], [1000000000, 1, 90000000],
      [999999999, 1000000000, 89999999], [2, 999999999, 90000000], [123456789, 536870912, 86028157],
    ].map(([a, b, m]) => test(power(a, b, m), [a, b, m]));
  },
};
