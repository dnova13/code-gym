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

/** 값을 작은 것부터 놓으며, 자리의 합을 빠르게 세는 나무(펜윅 트리)를 쓴다 */
function inversions(a) {
  const order = list(a.length, (i) => i).sort((x, y) => a[y] - a[x] || y - x);
  const sums = Array(a.length + 1).fill(0);
  let count = 0;
  for (const i of order) {
    for (let k = i; k > 0; k -= k & -k) count += sums[k];
    for (let k = i + 1; k <= a.length; k += k & -k) sums[k]++;
  }
  return count;
}
/** 한 칸짜리부터 네 장씩 합쳐 올라간다 */
function papers(g) {
  const count = [0, 0];
  let level = g;
  while (level.length > 1) {
    level = list(level.length / 2, (y) => list(level.length / 2, (x) => {
      const four = [level[2 * y][2 * x], level[2 * y][2 * x + 1], level[2 * y + 1][2 * x], level[2 * y + 1][2 * x + 1]];
      if (four[0] !== 2 && four.every((v) => v === four[0])) return four[0];
      for (const v of four) if (v !== 2) count[v]++;
      return 2;
    }));
  }
  if (level[0][0] !== 2) count[level[0][0]]++;
  return count;
}
const inversionTest = (a) => test(inversions(a), a.length, a);
const paperTest = (g) => test(papers(g), g.length, ...g);

const kthTest = (k, a) => test(a.slice().sort((x, y) => x - y)[k - 1], [a.length, k], a);

export const tests = {
  inversions() {
    const r = random(107);
    return [
      inversionTest([3, 1, 2]),
      inversionTest([5]),
      inversionTest([2, 2, 2]),
      inversionTest([5, 4, 3, 2, 1]),
      inversionTest(list(100000, () => r(1000000001))),
      inversionTest(list(100000, (i) => 100000 - i)),
    ];
  },
  "paper-cut"() {
    const r = random(109);
    return [
      paperTest([[0, 0, 1, 1], [0, 0, 1, 1], [1, 0, 0, 0], [0, 1, 0, 0]]),
      paperTest([[1]]),
      paperTest([[0, 0], [0, 0]]),
      paperTest(list(256, () => list(256, () => r(2)))),
      paperTest(list(256, (y) => list(256, (x) => (x * x + y * y < 200 * 200 ? 1 : 0)))),
    ];
  },
  "kth-number"() {
    const r = random(241);
    const big = list(200000, () => r(2000000001) - 1000000000);
    return [
      kthTest(3, [7, -2, 9, 4, 4]),
      kthTest(1, [5]),
      kthTest(2, [3, 3, 3]),
      kthTest(1, [2, 1]),
      kthTest(100000, big),
      kthTest(200000, big),
      kthTest(777, list(200000, (i) => i)),
      kthTest(150000, list(200000, () => r(3))),
    ];
  },
};
