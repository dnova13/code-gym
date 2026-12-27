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

/** 표의 맨 윗줄을 떼어 내고 왼쪽으로 돌리기를 되풀이한다 */
function spiral(grid) {
  const out = [];
  while (grid.length > 0) {
    const [top, ...rest] = grid;
    out.push(...top);
    grid = rest.length === 0 ? [] : list(rest[0].length, (x) => rest.map((row) => row[row.length - 1 - x]));
  }
  return out;
}
const compress = (s) => s.replace(/(.)\1+/g, (run, ch) => ch + run.length);
const spiralTest = (g) => test(spiral(g), [g.length, g[0].length], ...g);

/** 오르내림을 부호로 바꾸고, 오른 다음 바로 내리는 곳을 센다 */
function peaks(a) {
  const moves = a.slice(1).map((x, i) => Math.sign(x - a[i]));
  return moves.filter((m, i) => m === 1 && moves[i + 1] === -1).length;
}
const peakTest = (a) => test(peaks(a), a.length, a);

export const tests = {
  compress() {
    const r = random(13);
    const long = list(30000, () => String.fromCharCode(97 + r(3)).repeat(1 + r(3))).join("");
    return ["aaabcc", "a", "zz", "abc", "a".repeat(100000), long].map((s) => test(compress(s), s));
  },
  spiral() {
    const r = random(17);
    return [
      spiralTest([[1, 2, 3], [4, 5, 6], [7, 8, 9]]),
      spiralTest([[1, 2, 3, 4]]),
      spiralTest([[1], [2], [3]]),
      spiralTest([[1, 2], [3, 4], [5, 6]]),
      spiralTest([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]),
      spiralTest(list(60, () => list(40, () => r(1001)))),
    ];
  },
  "run-peaks"() {
    const r = random(223);
    return [
      peakTest([1, 3, 2, 5, 5, 4, 6, 1]),
      peakTest([7]),
      peakTest([1, 2]),
      peakTest([9, 1, 9]),
      peakTest([2, 2, 2, 2]),
      peakTest(list(200000, () => r(10001))),
      peakTest(list(200000, (i) => i % 2)),
    ];
  },
};
