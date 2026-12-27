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

/** 앞에 있는데 더 큰 짝의 수 */
const inversions = (a) => a.reduce((sum, x, i) => sum + a.slice(0, i).filter((y) => y > x).length, 0);
/** 세 기준을 숫자 하나로 합쳐 정렬한다 */
const ranking = (rows) =>
  rows
    .map(([solved, time], i) => ((100 - solved) * 10001 + time) * 100000 + i)
    .sort((a, b) => a - b)
    .map((v) => (v % 100000) + 1);
const swapTest = (a) => test(inversions(a), a.length, a);
const rankTest = (rows) => test(ranking(rows), rows.length, ...rows);

const countTest = (a) => test(a.slice().sort((x, y) => x - y), a.length, a);

export const tests = {
  "bubble-swaps"() {
    const r = random(37);
    return [
      swapTest([5, 2, 8, 1]),
      swapTest([1]),
      swapTest([3, 3, 3]),
      swapTest([1, 2, 3, 4]),
      swapTest(list(1000, (i) => 1000 - i)),
      swapTest(list(1000, () => r(1000001))),
    ];
  },
  ranking() {
    const r = random(41);
    return [
      rankTest([[3, 50], [5, 90], [5, 40], [3, 50]]),
      rankTest([[0, 0]]),
      rankTest(list(30000, () => [r(101), r(50)])),
    ];
  },
  "count-sort"() {
    const r = random(227);
    return [
      countTest([70, 100, 0, 70, 9]),
      countTest([55]),
      countTest([100, 0]),
      countTest(list(40000, () => r(101))),
      countTest(list(40000, () => 100)),
    ];
  },
};
