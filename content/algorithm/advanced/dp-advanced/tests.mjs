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

/** 값을 자리로 삼는 구간 최댓값 트리(펜윅)로 O(n log n)에 센다 */
function growing(a) {
  const tree = new Int32Array(1000002);
  let best = 0;
  for (const x of a) {
    let longest = 0;
    for (let i = x - 1; i > 0; i -= i & -i) longest = Math.max(longest, tree[i]);
    best = Math.max(best, ++longest);
    for (let i = x; i < tree.length; i += i & -i) tree[i] = Math.max(tree[i], longest);
  }
  return best;
}
/** 부하 목록을 만들어 스택으로 아래에서부터 계산한다 */
function joyful(boss, joy) {
  const kids = boss.map(() => []);
  boss.forEach((b, i) => b > 0 && kids[b - 1].push(i));
  const order = [0];
  for (const at of order) order.push(...kids[at]);
  const [free, away] = [[], []]; // free: 마음대로 고를 때, away: 나를 뺄 때
  for (const at of order.reverse()) {
    away[at] = kids[at].reduce((s, k) => s + free[k], 0);
    free[at] = Math.max(away[at], joy[at] + kids[at].reduce((s, k) => s + away[k], 0));
  }
  return free[0];
}
/** 순서를 모두 해 보되, 이미 찾은 것보다 길어지면 그만둔다 */
function tour(dist) {
  const n = dist.length;
  const cheapest = dist.map((row) => Math.min(...row.filter((d) => d > 0)));
  let best = Infinity;
  const go = (at, seen, sum, rest) => {
    if (sum + rest >= best) return;
    if (seen === 2 ** n - 1) return void (best = Math.min(best, sum));
    list(n, (i) => i)
      .filter((to) => !((seen >> to) & 1))
      .sort((a, b) => dist[at][a] - dist[at][b])
      .forEach((to) => go(to, seen | (1 << to), sum + dist[at][to], rest - cheapest[at]));
  };
  // 남은 곳마다 적어도 가장 짧은 길 하나는 걸어야 한다. 마지막 집에서는 안 걸으니 가장 큰 것을 뺀다
  const least = n === 1 ? 0 : cheapest.reduce((a, b) => a + b, 0) - Math.max(...cheapest);
  go(0, 1, 0, least);
  return best;
}
const growTest = (a) => test(growing(a), a.length, a);
const partyTest = (boss, joy) => test(joyful(boss, joy), boss.length, boss, joy);
const tourTest = (dist) => test(tour(dist), dist.length, ...dist);

export const tests = {
  growing() {
    const r = random(331);
    return [
      growTest([3, 1, 4, 1, 5, 9, 2, 6]),
      growTest([7]),
      growTest([5, 5, 5]),
      growTest([9, 7, 3]),
      growTest([1, 100, 2, 3, 99, 4]),
      growTest(list(100000, () => 1 + r(1000000))),
      growTest(list(100000, (i) => i + 1)),
      growTest(list(100000, (i) => 1 + i + r(5000))),
    ];
  },
  party() {
    const r = random(337);
    const joys = (n) => list(n, () => 1 + r(1000));
    return [
      partyTest([0, 1, 1, 2, 2], [5, 3, 4, 2, 6]),
      partyTest([0], [9]),
      partyTest([0, 1, 1], [10, 4, 5]),
      partyTest([0, 1, 2, 3], [10, 1, 1, 10]),
      partyTest(list(100000, (i) => i), joys(100000)),
      partyTest(list(100000, (i) => (i === 0 ? 0 : 1 + r(i))), joys(100000)),
      partyTest(list(100000, (i) => (i === 0 ? 0 : 1)), joys(100000)),
    ];
  },
  "visit-everyone"() {
    const r = random(347);
    const table = (n, top) => list(n, (i) => list(n, (j) => (i === j ? 0 : 1 + r(top))));
    return [
      tourTest([[0, 5, 1], [2, 0, 9], [7, 1, 0]]),
      tourTest([[0]]),
      tourTest([[0, 3], [8, 0]]),
      tourTest([[0, 1, 2, 9], [9, 0, 1, 1], [9, 9, 0, 1], [9, 9, 100, 0]]),
      tourTest(table(8, 1000)),
      tourTest(table(12, 1000)),
      tourTest(table(12, 1000)),
    ];
  },
};
