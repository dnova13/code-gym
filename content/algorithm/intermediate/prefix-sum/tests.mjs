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

/** 구간을 √n칸씩 나눈 합으로 구한다 */
function rangeSums(a, queries) {
  const size = 300;
  const blocks = list(Math.ceil(a.length / size), (b) => a.slice(b * size, (b + 1) * size).reduce((x, y) => x + y, 0));
  return queries.map(([l, r]) => {
    let sum = 0;
    for (let i = l - 1; i < r; ) {
      if (i % size === 0 && i + size <= r) (sum += blocks[i / size]), (i += size);
      else sum += a[i++];
    }
    return sum;
  });
}
/** 합마다 처음과 마지막 자리를 모아 가장 먼 것을 고른다 */
function balanced(days) {
  const spots = new Map([[0, [0, 0]]]);
  let sum = 0;
  days.forEach((d, i) => {
    sum += d === 1 ? 1 : -1;
    if (spots.has(sum)) spots.get(sum)[1] = i + 1;
    else spots.set(sum, [i + 1, i + 1]);
  });
  return [...spots.values()].reduce((best, [first, last]) => Math.max(best, last - first), 0);
}
const sumTest = (a, q) => ({ stdin: test("", [a.length, q.length], a, ...q).stdin, expected: rangeSums(a, q).join("\n") + "\n" });
const dayTest = (a) => test(balanced(a), a.length, a);

/** 시작과 끝을 순서대로 지나가며 지금 받는 양을 고친다 */
function giftsOf(n, rows) {
  const change = new Map();
  for (const [l, r, v] of rows) {
    change.set(l, (change.get(l) ?? 0) + v);
    change.set(r + 1, (change.get(r + 1) ?? 0) - v);
  }
  let now = 0;
  return list(n, (i) => (now += change.get(i + 1) ?? 0));
}
const giftTest = (n, rows) => test(giftsOf(n, rows), [n, rows.length], ...rows);

export const tests = {
  "range-sum"() {
    const r = random(59);
    const n = 100000;
    const q = 20000;
    const range = () => [1 + r(n), 1 + r(n)].sort((x, y) => x - y);
    return [
      sumTest([3, 1, 4, 1, 5], [[1, 5], [2, 4], [3, 3]]),
      sumTest([-7], [[1, 1]]),
      sumTest(list(n, () => r(20001) - 10000), list(q, range)),
    ];
  },
  "balanced-days"() {
    const r = random(61);
    return [
      dayTest([1, 1, 0, 1, 0, 0, 0]),
      dayTest([1]),
      dayTest([1, 1, 1]),
      dayTest([0, 0, 1, 0, 1, 1, 1]),
      dayTest(list(200000, () => r(2))),
      dayTest(list(200000, (i) => (i < 100000 ? 1 : 0))),
    ];
  },
  "range-add"() {
    const r = random(229);
    const row = (n) => () => {
      const [x, y] = [1 + r(n), 1 + r(n)];
      return [Math.min(x, y), Math.max(x, y), r(2001) - 1000];
    };
    return [
      giftTest(5, [[1, 3, 2], [2, 5, 3], [4, 4, -1]]),
      giftTest(1, [[1, 1, 7]]),
      giftTest(4, [[4, 4, 5], [1, 4, -5]]),
      giftTest(100, list(200, row(100))),
      giftTest(20000, list(50000, row(20000))),
      giftTest(20000, list(50000, () => [1, 20000, 1000])),
    ];
  },
};
