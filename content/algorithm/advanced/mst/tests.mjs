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

/** 묶음마다 밖으로 나가는 가장 싼 선을 한꺼번에 고르는 방법(보루프카) */
function lines(n, edges) {
  const parent = list(n, (i) => i);
  const find = (x) => {
    while (parent[x] !== x) x = parent[x] = parent[parent[x]];
    return x;
  };
  let [groups, total] = [n, 0];
  while (groups > 1) {
    const best = new Map();
    edges.forEach(([a, b, cost], i) => {
      const [x, y] = [find(a), find(b)];
      if (x === y) return;
      for (const g of [x, y]) if (!best.has(g) || cost < edges[best.get(g)][2]) best.set(g, i);
    });
    if (best.size === 0) return -1;
    for (const i of best.values()) {
      const [x, y] = [find(edges[i][0]), find(edges[i][1])];
      if (x !== y) (parent[x] = y), (total += edges[i][2]), groups--;
    }
  }
  return total;
}
const towers = (p) => lines(p.length, p.flatMap(([x, y], i) => p.slice(0, i).map(([a, b], j) => [i, j, Math.abs(x - a) + Math.abs(y - b)])));
const lineTest = (n, edges) => test(lines(n, edges), [n, edges.length], ...edges);
const towerTest = (p) => test(towers(p), p.length, ...p);

export const tests = {
  "power-lines"() {
    const r = random(173);
    const n = 20000;
    const tree = list(n - 1, (i) => [r(i + 1), i + 1, 1 + r(10000)]);
    return [
      lineTest(4, [[0, 1, 3], [0, 2, 2], [1, 2, 1], [2, 3, 4]]),
      lineTest(3, [[0, 1, 5]]),
      lineTest(1, [[0, 0, 7]]),
      lineTest(2, [[0, 1, 9], [1, 0, 4]]),
      lineTest(n, [...tree, ...list(30000, () => [r(n), r(n), 1 + r(10000)])]),
      lineTest(n, list(50000, () => [r(n - 1), r(n - 1), 1 + r(10000)])),
    ];
  },
  "signal-towers"() {
    const r = random(179);
    const spot = (far) => () => [r(2 * far + 1) - far, r(2 * far + 1) - far];
    return [
      towerTest([[0, 0], [2, 2], [3, 10], [5, 2], [7, 0]]),
      towerTest([[4, 4]]),
      towerTest([[1, 1], [1, 1]]),
      towerTest([[-5, 0], [5, 0], [0, 0]]),
      towerTest(list(1000, spot(10000))),
      towerTest(list(1000, spot(20))),
    ];
  },
};
