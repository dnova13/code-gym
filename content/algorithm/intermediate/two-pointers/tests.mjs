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

/** 누적 합에서 이분 탐색으로 끝나는 날을 찾는다 */
function shortest(a, target) {
  const sums = [0];
  for (const x of a) sums.push(sums.at(-1) + x);
  let best = Infinity;
  for (let l = 0; l < a.length; l++) {
    let [lo, hi] = [l + 1, a.length + 1];
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (sums[mid] - sums[l] >= target) hi = mid;
      else lo = mid + 1;
    }
    if (lo <= a.length) best = Math.min(best, lo - l);
  }
  return best === Infinity ? 0 : best;
}
function unique(s) {
  let best = 0;
  for (let l = 0; l < s.length; l++) {
    const seen = new Set();
    let r = l;
    while (r < s.length && !seen.has(s[r])) seen.add(s[r++]);
    best = Math.max(best, r - l);
  }
  return best;
}
/** 절댓값으로 정렬하면 부호를 바꾼 가장 가까운 짝이 이웃한다. 부호가 같은 짝은 가장 작은 둘만 본다 */
function closest(a) {
  const plus = a.filter((x) => x >= 0).sort((x, y) => x - y);
  const minus = a.filter((x) => x < 0).map((x) => -x).sort((x, y) => x - y);
  let best = Math.min(plus.length > 1 ? plus[0] + plus[1] : Infinity, minus.length > 1 ? minus[0] + minus[1] : Infinity);
  const all = [...plus.map((v) => [v, 0]), ...minus.map((v) => [v, 1])].sort((x, y) => x[0] - y[0]);
  const last = [-Infinity, -Infinity];
  for (const [v, side] of all) {
    best = Math.min(best, v - last[1 - side]);
    last[side] = v;
  }
  return best;
}
const spanTest = (a, target) => test(shortest(a, target), [a.length, target], a);
const pairTest = (a) => test(closest(a), a.length, a);

export const tests = {
  "shortest-span"() {
    const r = random(43);
    return [
      spanTest([2, 3, 1, 2, 4, 3], 7),
      spanTest([1, 1, 1], 5),
      spanTest([10], 10),
      spanTest([0, 0, 5, 0, 5], 10),
      spanTest(list(200000, () => r(1001)), 5000000),
      spanTest(list(200000, () => 1), 200000),
    ];
  },
  "unique-run"() {
    const r = random(47);
    const word = (n, k) => list(n, () => String.fromCharCode(97 + r(k))).join("");
    return ["abcabd", "a", "zzzz", "abba", word(100000, 26), "abcdefghijklmnopqrstuvwxyz".repeat(3800)].map((s) => test(unique(s), s));
  },
  "closest-pair"() {
    const r = random(53);
    return [
      pairTest([-7, 2, 10, 5, -4]),
      pairTest([3, 4]),
      pairTest([-1, -1, 5]),
      pairTest([0, 0]),
      pairTest(list(100000, () => r(2000000001) - 1000000000)),
      pairTest(list(100000, () => 1 + r(1000000000))),
    ];
  },
};
