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

/** 줄어든 곳만 다시 보는 방법으로, 더 줄지 않을 때까지 되풀이한다 */
function relax(n, near, start, first) {
  const dist = Array(n).fill(Infinity);
  dist[start] = first;
  let changed = new Set([start]);
  while (changed.size) {
    const next = new Set();
    for (const at of changed) {
      for (const [to, cost] of near(at)) if (dist[at] + cost < dist[to]) (dist[to] = dist[at] + cost), next.add(to);
    }
    changed = next;
  }
  return dist;
}
function delivery(n, roads) {
  const near = list(n, () => []);
  for (const [a, b, cost] of roads) near[a].push([b, cost]), near[b].push([a, cost]);
  return relax(n, (at) => near[at], 0, 0).map((d) => (d === Infinity ? -1 : d));
}
function walk(g) {
  const [h, w] = [g.length, g[0].length];
  const near = (at) => {
    const [y, x] = [Math.floor(at / w), at % w];
    return [[y, x + 1], [y + 1, x], [y, x - 1], [y - 1, x]].filter(([a, b]) => g[a]?.[b] !== undefined).map(([a, b]) => [a * w + b, g[a][b]]);
  };
  return relax(h * w, near, 0, g[0][0]).at(-1);
}
const deliveryTest = (n, roads) => test(delivery(n, roads), [n, roads.length], ...roads);
const walkTest = (g) => test(walk(g), [g.length, g[0].length], ...g);

export const tests = {
  delivery() {
    const r = random(139);
    return [
      deliveryTest(4, [[0, 1, 4], [0, 2, 1], [2, 1, 2], [1, 3, 5]]),
      deliveryTest(3, [[1, 2, 5]]),
      deliveryTest(2, [[0, 1, 7], [1, 0, 3]]),
      deliveryTest(10000, list(50000, () => [r(10000), r(10000), 1 + r(1000)])),
      deliveryTest(10000, list(9999, (i) => [i, i + 1, 1 + r(100)])),
    ];
  },
  "cheapest-walk"() {
    const r = random(149);
    return [
      walkTest([[1, 9, 1, 1], [1, 9, 1, 9], [1, 1, 1, 9], [9, 9, 1, 1]]),
      walkTest([[5]]),
      walkTest([[1, 9, 1, 1, 1], [1, 9, 1, 9, 1], [1, 1, 1, 9, 1]]),
      walkTest(list(200, () => list(200, () => r(10)))),
      walkTest(list(200, (y) => list(200, (x) => (y % 4 === 1 && x !== 199) || (y % 4 === 3 && x !== 0) ? 9 : 0))),
    ];
  },
};
