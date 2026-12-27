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

/** 가격마다 몇 개씩 쓸지를 정해 모두 만든 뒤 정렬한다 */
function snacks(prices, target) {
  let sets = [[]];
  for (const p of prices) {
    sets = sets.flatMap((s) => {
      const left = target - s.reduce((a, b) => a + b, 0);
      return list(Math.floor(left / p) + 1, (k) => [...s, ...Array(k).fill(p)]);
    });
  }
  return sets
    .filter((s) => s.reduce((a, b) => a + b, 0) === target)
    .sort((a, b) => {
      const at = a.findIndex((x, i) => x !== b[i]);
      return a[at] - b[at];
    });
}
const snackTest = (prices, target) => ({
  stdin: test("", [prices.length, target], prices).stdin,
  expected: snacks(prices, target).map((s) => s.join("+") + "\n").join(""),
});

export const tests = {
  // 널리 알려진 값이다
  queens: () => [[4, 2], [1, 1], [2, 0], [3, 0], [6, 4], [8, 92], [9, 352]].map(([n, count]) => test(count, n)),
  "snack-sets": () => [
    snackTest([2, 3, 5], 8),
    snackTest([7], 21),
    snackTest([4, 6, 30], 30),
    snackTest([2, 3, 4, 5, 6, 7, 8, 9], 24),
    snackTest([2, 3, 5, 7, 11, 13, 17, 19], 30),
  ],
};
