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

/** 묶음마다 사람 목록을 들고 있다가, 작은 쪽의 이름표를 모두 바꾼다 */
function clubs(n) {
  const label = list(n, (i) => i);
  const members = list(n, (i) => [i]);
  return {
    same: (a, b) => label[a] === label[b],
    join(a, b) {
      let [x, y] = [label[a], label[b]];
      if (x === y) return;
      if (members[x].length > members[y].length) [x, y] = [y, x];
      for (const p of members[x]) (label[p] = y), members[y].push(p);
      members[x] = [];
    },
  };
}
function answers(n, events) {
  const c = clubs(n);
  const out = [];
  for (const [ask, a, b] of events) ask ? out.push(c.same(a, b) ? 1 : 0) : c.join(a, b);
  return out;
}
function extra(n, cables) {
  const c = clubs(n);
  for (const [i, [a, b]] of cables.entries()) {
    if (c.same(a, b)) return i + 1;
    c.join(a, b);
  }
  return 0;
}
const clubTest = (n, events) => ({ stdin: test("", [n, events.length], ...events).stdin, expected: answers(n, events).join("\n") + "\n" });
const cableTest = (n, cables) => test(extra(n, cables), [n, cables.length], ...cables);

/** 다리마다 '언제 끊어지나'를 값으로 보고, 늦게 끊어지는 것부터 이으며 줄어드는 때를 적는다 */
function islandGroups(n, bridges) {
  const group = list(n + 1, (i) => [i]);
  const joins = new Set();
  for (let i = bridges.length - 1; i >= 0; i--) {
    let [a, b] = bridges[i].map((x) => group[x]);
    if (a === b) continue;
    if (a.length < b.length) [a, b] = [b, a];
    for (const x of b) {
      a.push(x);
      group[x] = a;
    }
    joins.add(i);
  }
  let groups = n - joins.size;
  return bridges.map((_, i) => (groups += joins.has(i) ? 1 : 0));
}
const bridgeTest = (n, bridges) => test(islandGroups(n, bridges), [n, bridges.length], ...bridges);

export const tests = {
  "same-club"() {
    const r = random(163);
    const n = 50000;
    return [
      clubTest(5, [[0, 0, 1], [1, 0, 2], [0, 1, 2], [1, 0, 2], [1, 3, 4], [1, 3, 3]]),
      clubTest(1, [[1, 0, 0]]),
      clubTest(4, [[0, 0, 1], [0, 2, 3], [0, 1, 3], [1, 0, 2]]),
      clubTest(n, list(n, () => [r(2), r(n), r(n)])),
      clubTest(n, list(n, (i) => (i < 25000 ? [0, i, i + 1] : [1, 0, r(30000)]))),
    ];
  },
  "extra-cable"() {
    const r = random(167);
    const n = 50000;
    const tree = list(n - 1, (i) => [r(i + 1), i + 1]);
    return [
      cableTest(4, [[0, 1], [1, 2], [2, 0], [2, 3]]),
      cableTest(3, [[0, 1], [1, 2]]),
      cableTest(2, [[1, 1]]),
      cableTest(5, [[0, 1], [2, 3], [1, 0]]),
      cableTest(n, tree),
      cableTest(n, [...tree, [17, 40000]]),
      cableTest(n, list(n - 1, (i) => [i + 1, i])),
    ];
  },
  "broken-bridges"() {
    const r = random(269);
    const pair = (n) => () => [1 + r(n), 1 + r(n)];
    return [
      bridgeTest(4, [[1, 2], [2, 3], [1, 3], [3, 4]]),
      bridgeTest(1, [[1, 1]]),
      bridgeTest(2, [[1, 2], [2, 1]]),
      bridgeTest(50000, list(30000, pair(50000))),
      bridgeTest(30001, list(30000, (i) => [i + 1, i + 2])),
      bridgeTest(100, list(30000, pair(100))),
    ];
  },
};
