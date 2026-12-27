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

/** 방마다 처음 들른 때를 적어 구한다 */
function loop(next) {
  const seen = new Map();
  for (let at = 0, t = 0; at !== -1; at = next[at], t++) {
    if (seen.has(at)) return t - seen.get(at);
    seen.set(at, t);
  }
  return 0;
}
const reverseTest = (a) => test([...a].reverse(), a.length, a);
const loopTest = (a) => test(loop(a), a.length, a);

export const tests = {
  reverse() {
    const r = random(67);
    return [[1, 2, 3], [7], [4, 4], list(25000, () => r(1000000))].map(reverseTest);
  },
  "loop-length"() {
    const r = random(71);
    return [
      loopTest([1, 2, 3, 1]),
      loopTest([1, 2, -1]),
      loopTest([0]),
      loopTest([-1]),
      loopTest([2, 0, 1]),
      loopTest(list(100000, (i) => (i === 99999 ? 30000 : i + 1))),
      loopTest(list(100000, (i) => (i === 99999 ? -1 : i + 1))),
      loopTest(list(100000, () => r(100000))),
    ];
  },
};
