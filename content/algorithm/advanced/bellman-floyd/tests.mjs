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

/** 모든 쌍을 구해 0번에서 갈 수 있는 점 가운데 자기로 돌아오는 비용이 음수인 것이 있는지 본다 */
function hasLoop(n, roads) {
  const d = list(n, () => Array(n).fill(Infinity));
  for (const [a, b, cost] of roads) d[a][b] = Math.min(d[a][b], cost);
  for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    d[i][j] = Math.max(-1e9, Math.min(d[i][j], d[i][k] + d[k][j]));
  }
  return list(n, (i) => (i === 0 || d[0][i] < Infinity) && d[i][i] < 0).some(Boolean);
}
/** 마을마다 가장 가까운 곳부터 확정한다 */
function meeting(n, roads) {
  const cost = list(n, () => Array(n).fill(Infinity));
  for (const [a, b, c] of roads) cost[a][b] = cost[b][a] = Math.min(cost[a][b], c);
  const worst = list(n, (start) => {
    const dist = cost[start].map((c, i) => (i === start ? 0 : c));
    const left = new Set(dist.keys());
    while (left.size) {
      const at = [...left].reduce((x, y) => (dist[y] < dist[x] ? y : x));
      left.delete(at);
      for (const to of left) dist[to] = Math.min(dist[to], dist[at] + cost[at][to]);
    }
    return Math.max(...dist);
  });
  const best = Math.min(...worst);
  return [worst.indexOf(best), best];
}
const loopTest = (n, roads) => test(hasLoop(n, roads), [n, roads.length], ...roads);
const townTest = (n, roads) => test(meeting(n, roads), [n, roads.length], ...roads);

/** 탄 횟수마다 닿은 도시만 넓혀 간다 */
function cheapest(n, k, flights) {
  const out = list(n + 1, () => []);
  for (const [a, b, c] of flights) out[a].push([b, c]);
  let now = new Map([[1, 0]]);
  let best = Infinity;
  for (let taken = 1; taken <= k + 1; taken++) {
    const next = new Map();
    for (const [at, d] of now) for (const [to, c] of out[at]) next.set(to, Math.min(next.get(to) ?? Infinity, d + c));
    best = Math.min(best, next.get(n) ?? Infinity);
    now = next;
  }
  return best === Infinity ? -1 : best;
}
const stopTest = (n, k, flights) => test(cheapest(n, k, flights), [n, flights.length, k], ...flights);

export const tests = {
  "refund-loop"() {
    const r = random(151);
    // 도시마다 높이를 정하고 '비용 + 높이 차이'로 두면 음수 고리가 생기지 않는다
    const height = list(300, () => r(90));
    const safe = list(2999, () => {
      const [a, b] = [r(300), r(300)];
      return [a, b, r(500) + height[b] - height[a]];
    });
    const line = list(299, (i) => [298 - i, 299 - i, -1]);
    return [
      loopTest(3, [[0, 1, 2], [1, 2, -5], [2, 1, 3]]),
      loopTest(3, [[0, 1, 2], [1, 2, -5], [2, 1, 5]]),
      loopTest(1, [[0, 0, -1]]),
      loopTest(4, [[0, 1, 1], [2, 3, -5], [3, 2, 1]]),
      loopTest(300, safe),
      loopTest(300, [...line, [299, 0, 298]]),
      loopTest(300, [...line, [299, 0, 299]]),
    ];
  },
  "meeting-town"() {
    const r = random(157);
    const any = (n, m, far) => [...list(n - 1, (i) => [r(i + 1), i + 1, 1 + r(far)]), ...list(m - n + 1, () => [r(n), r(n), 1 + r(far)])];
    return [
      townTest(4, [[0, 1, 3], [1, 2, 4], [2, 3, 1], [0, 3, 9]]),
      townTest(1, [[0, 0, 5]]),
      townTest(2, [[0, 1, 9], [1, 0, 4]]),
      townTest(120, any(120, 5000, 1000)),
      townTest(120, any(120, 130, 1000)),
      townTest(120, any(120, 119, 3)),
    ];
  },
  "k-stops"() {
    const r = random(263);
    const flight = (n) => () => {
      const a = 1 + r(n);
      return [a, 1 + ((a + r(n - 1)) % n), 1 + r(10000)];
    };
    const chain = list(499, (i) => [i + 1, i + 2, 1]);
    return [
      stopTest(4, 1, [[1, 2, 1], [2, 3, 1], [3, 4, 1], [1, 3, 5], [1, 4, 9]]),
      stopTest(2, 0, [[1, 2, 7]]),
      stopTest(3, 0, [[1, 2, 1], [2, 3, 1]]),
      stopTest(3, 5, [[3, 1, 1], [1, 2, 4]]),
      stopTest(500, 50, list(5000, flight(500))),
      stopTest(500, 2, list(5000, flight(500))),
      stopTest(500, 50, [...chain, [1, 460, 500]]),
    ];
  },
};
