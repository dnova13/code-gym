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

/** 과목마다 '그 앞에 이어진 가장 긴 줄'을 거꾸로 따라가며 구한다. 따라가다 자기를 만나면 고리다 */
function semesters(n, rules) {
  const before = list(n, () => []);
  for (const [a, b] of rules) before[b].push(a);
  const depth = Array(n).fill(0); // 0: 아직, -1: 따라가는 중
  for (let start = 0; start < n; start++) {
    const stack = depth[start] ? [] : [[start, 0]];
    if (stack.length) depth[start] = -1;
    while (stack.length) {
      const top = stack.at(-1);
      const need = before[top[0]][top[1]++];
      if (need === undefined) {
        depth[top[0]] = 1 + before[top[0]].reduce((best, x) => Math.max(best, depth[x]), 0);
        stack.pop();
      } else if (depth[need] === -1) return -1;
      else if (depth[need] === 0) (depth[need] = -1), stack.push([need, 0]);
    }
  }
  return depth.reduce((x, y) => Math.max(x, y));
}
/** 할 수 있는 일을 매번 앞에서부터 찾는다 */
function smallest(n, rules) {
  const after = list(n, () => []);
  const left = Array(n).fill(0);
  for (const [a, b] of rules) after[a].push(b), left[b]++;
  const order = [];
  while (order.length < n) {
    const at = left.indexOf(0);
    if (at < 0) return [-1];
    left[at] = -1;
    order.push(at);
    for (const b of after[at]) left[b]--;
  }
  return order;
}
/** 번호를 섞은 뒤 앞에서 뒤로만 규칙을 만들면 고리가 없다 */
function rulesFor(r, n, m, near = n) {
  const name = list(n, (i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = r(i + 1);
    [name[i], name[j]] = [name[j], name[i]];
  }
  return list(m, () => {
    const a = r(n - 1);
    return [name[a], name[a + 1 + r(Math.min(near, n - 1 - a))]];
  });
}
const semesterTest = (n, rules) => test(semesters(n, rules), [n, rules.length], ...rules);
const orderTest = (n, rules) => test(smallest(n, rules), [n, rules.length], ...rules);

export const tests = {
  semesters() {
    const r = random(181);
    return [
      semesterTest(4, [[0, 1], [0, 2], [1, 3], [2, 3]]),
      semesterTest(3, [[0, 1], [1, 0]]),
      semesterTest(3, [[2, 1]]),
      semesterTest(5, [[0, 1], [1, 2], [2, 3], [0, 3], [4, 3]]),
      semesterTest(20000, rulesFor(r, 20000, 50000)),
      semesterTest(20000, list(19999, (i) => [i + 1, i])),
      semesterTest(20000, [...rulesFor(r, 20000, 49000), [5, 6], [6, 5]]),
    ];
  },
  "smallest-order"() {
    const r = random(191);
    return [
      orderTest(5, [[3, 0], [4, 1], [1, 2]]),
      orderTest(2, [[0, 1], [1, 0]]),
      orderTest(1, [[0, 0]]),
      orderTest(4, [[3, 0], [3, 1]]),
      orderTest(10000, rulesFor(r, 10000, 50000)),
      orderTest(10000, rulesFor(r, 10000, 20000, 30)),
    ];
  },
};
