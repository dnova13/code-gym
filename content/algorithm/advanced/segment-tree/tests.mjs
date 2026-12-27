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

/** 300칸씩 나눈 합을 들고 있는다 */
function sales(a, events) {
  const size = 300;
  const now = [...a];
  const blocks = list(Math.ceil(a.length / size), (b) => a.slice(b * size, (b + 1) * size).reduce((x, y) => x + y, 0));
  const out = [];
  for (const [kind, x, y] of events) {
    if (kind === 1) {
      blocks[Math.floor(x / size)] += y - now[x];
      now[x] = y;
      continue;
    }
    let sum = 0;
    for (let i = x; i <= y; ) {
      if (i % size === 0 && i + size - 1 <= y) (sum += blocks[i / size]), (i += size);
      else sum += now[i++];
    }
    out.push(sum);
  }
  return out;
}
function seats(n, ks) {
  const empty = list(n, (i) => i + 1);
  return ks.map((k) => empty.splice(k - 1, 1)[0]);
}
const lines = (values) => values.join("\n") + "\n";
const saleTest = (a, events) => ({ stdin: test("", [a.length, events.length], a, ...events).stdin, expected: lines(sales(a, events)) });
const seatTest = (n, ks) => ({ stdin: test("", [n, ks.length], ks).stdin, expected: lines(seats(n, ks)) });

export const tests = {
  "live-sales"() {
    const r = random(199);
    const n = 50000;
    const event = () => (r(2) ? [1, r(n), r(1001)] : [2, ...[r(n), r(n)].sort((x, y) => x - y)]);
    return [
      saleTest([3, 1, 4, 6], [[2, 1, 3], [1, 1, 5], [2, 1, 3], [2, 0, 1]]),
      saleTest([7], [[2, 0, 0], [1, 0, 2], [2, 0, 0]]),
      saleTest([1, 2, 3, 4, 5], [[2, 0, 4], [2, 4, 4], [1, 4, 0], [2, 2, 4]]),
      saleTest(list(n, () => r(1001)), [...list(19999, event), [2, 0, n - 1]]),
    ];
  },
  "kth-seat"() {
    const r = random(211);
    return [
      seatTest(5, [2, 2, 3, 1]),
      seatTest(1, [1]),
      seatTest(6, [6, 5, 4, 3, 2, 1]),
      seatTest(50000, list(20000, (i) => 1 + r(50000 - i))),
      seatTest(20000, list(20000, () => 1)),
    ];
  },
};
