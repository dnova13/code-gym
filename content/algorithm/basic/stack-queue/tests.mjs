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

/** 짝이 맞는 괄호를 더 없을 때까지 지운다. 짧은 입력에만 쓴다 */
function valid(s) {
  for (let before = ""; before !== s; ) {
    before = s;
    s = s.replace(/\(\)|\[\]|\{\}/g, "");
  }
  return s === "";
}
/** 뒤에서부터, 기온마다 가장 가까운 날을 기억한다 */
function waits(temps) {
  const next = new Map();
  const out = Array(temps.length).fill(0);
  for (let i = temps.length - 1; i >= 0; i--) {
    let best = Infinity;
    for (let t = temps[i] + 1; t <= 50; t++) best = Math.min(best, next.get(t) ?? Infinity);
    if (best < Infinity) out[i] = best - i;
    next.set(temps[i], i);
  }
  return out;
}
/** 이분 탐색으로 범위에 드는 첫 방문을 찾는다 */
function visits(times, span) {
  return times.map((t, i) => {
    let [lo, hi] = [0, i];
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (times[mid] >= t - span) hi = mid;
      else lo = mid + 1;
    }
    return i - lo + 1;
  });
}
const waitTest = (a) => test(waits(a), a.length, a);
const visitTest = (a, span) => test(visits(a, span), [a.length, span], a);

export const tests = {
  brackets() {
    const deep = "([{".repeat(16000);
    const closed = deep + "}])".repeat(16000);
    return [
      ...["([])", "(]", "((", "))", "{[()]}()", "([)]", "]"].map((s) => test(valid(s), s)),
      test(true, closed),
      test(false, closed.slice(0, -1)),
      test(true, "()".repeat(50000)),
    ];
  },
  "warmer-day"() {
    const r = random(29);
    return [
      waitTest([20, 18, 19, 25, 21]),
      waitTest([5]),
      waitTest([3, 3, 3, 4]),
      waitTest(list(60000, () => r(101) - 50)),
      waitTest(list(30000, (i) => (i === 29999 ? 50 : 0))),
      waitTest(list(90000, () => 0)), // 날마다 끝까지 뒤지면 40억 번
    ];
  },
  "recent-visits"() {
    const r = random(31);
    let t = 0;
    return [
      visitTest([1, 3, 6, 7, 12], 5),
      visitTest([4, 4, 4], 0),
      visitTest([0], 10),
      visitTest(list(50000, () => (t += r(20))), 1000),
    ];
  },
};
