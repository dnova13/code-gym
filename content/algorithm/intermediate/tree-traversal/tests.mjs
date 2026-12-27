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

/** 부모가 항상 앞 번호인 아무 나무 만들기 */
function tree(n, pick) {
  const child = list(n, () => [-1, -1]);
  for (let i = 1; i < n; i++) {
    let at = pick(i);
    while (child[at][0] !== -1 && child[at][1] !== -1) at = child[at][i % 2];
    child[at][child[at][0] === -1 && (child[at][1] !== -1 || i % 3) ? 0 : 1] = i;
  }
  return child;
}
/** 부모가 앞 번호이므로 앞에서부터 깊이를 정할 수 있다 */
function levelMax(rows) {
  const depth = Array(rows.length).fill(0);
  const best = [];
  rows.forEach(([value, l, r], i) => {
    for (const c of [l, r]) if (c !== -1) depth[c] = depth[i] + 1;
    best[depth[i]] = Math.max(best[depth[i]] ?? -1, value);
  });
  return best;
}
/** 아무 데서나 가장 먼 곳을 찾고, 거기서 다시 가장 먼 곳을 찾는다 */
function farthest(child) {
  const near = child.map((pair) => pair.filter((c) => c !== -1));
  child.forEach((pair, i) => pair.forEach((c) => c !== -1 && near[c].push(i)));
  const walk = (start) => {
    const dist = Array(child.length).fill(-1);
    dist[start] = 0;
    const queue = [start];
    for (const at of queue) for (const to of near[at]) if (dist[to] < 0) (dist[to] = dist[at] + 1), queue.push(to);
    return [queue.at(-1), dist[queue.at(-1)]];
  };
  return walk(walk(0)[0])[1];
}
const levelTest = (rows) => test(levelMax(rows), rows.length, ...rows);
const pathTest = (rows) => test(farthest(rows), rows.length, ...rows);

/** 위에서부터 들어간 때와 나온 때를 적으면 그 사이가 내 아래다 */
function below(boss) {
  const kids = boss.map(() => []);
  boss.forEach((b, i) => b > 0 && kids[b - 1].push(i));
  const answer = boss.map(() => 0);
  const stack = [[0, false]];
  let seen = 0;
  while (stack.length > 0) {
    const [at, done] = stack.pop();
    if (done) answer[at] += seen;
    else {
      answer[at] -= ++seen;
      stack.push([at, true], ...kids[at].map((k) => [k, false]));
    }
  }
  return answer;
}
const belowTest = (boss) => test(below(boss), boss.length, boss);

export const tests = {
  "level-max"() {
    const r = random(73);
    const values = (child) => child.map((pair) => [r(1000001), ...pair]);
    return [
      levelTest([[5, 1, 2], [3, 3, 4], [9, -1, -1], [7, -1, -1], [1, -1, -1]]),
      levelTest([[0, -1, -1]]),
      levelTest([[1, -1, 1], [2, 2, -1], [3, -1, -1]]),
      levelTest(values(tree(50000, (i) => r(i)))),
      levelTest(values(tree(50000, (i) => (i - 1) >> 1))),
    ];
  },
  "longest-path"() {
    const r = random(79);
    return [
      pathTest([[1, 2], [3, 4], [-1, -1], [-1, -1], [-1, -1]]),
      pathTest([[-1, -1]]),
      pathTest([[1, -1], [2, 4], [3, -1], [-1, -1], [-1, 5], [6, -1], [-1, -1]]),
      pathTest(list(500, (i) => (i < 499 ? [i + 1, -1] : [-1, -1]))),
      pathTest(tree(50000, (i) => r(i))),
    ];
  },
  "subtree-size"() {
    const r = random(233);
    return [
      belowTest([0, 1, 1, 2, 2, 3]),
      belowTest([0]),
      belowTest([0, 1, 1, 1]),
      belowTest(list(30000, (i) => i)),
      belowTest(list(30000, (i) => (i === 0 ? 0 : 1 + r(i)))),
      belowTest(list(30000, (i) => (i + 1) >> 1)),
    ];
  },
};
