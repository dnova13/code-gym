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

/** 거리가 줄어들지 않을 때까지 표를 앞뒤로 훑는다 */
function maze(g) {
  const [h, w] = [g.length, g[0].length];
  const d = g.map((row) => row.map(() => Infinity));
  d[0][0] = 0;
  const relax = (y, x) => {
    if (g[y][x]) return false;
    const best = 1 + Math.min(d[y - 1]?.[x] ?? Infinity, d[y + 1]?.[x] ?? Infinity, d[y][x - 1] ?? Infinity, d[y][x + 1] ?? Infinity);
    if (best >= d[y][x]) return false;
    d[y][x] = best;
    return true;
  };
  for (let changed = true; changed; ) {
    changed = false;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) changed = relax(y, x) || changed;
    for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) changed = relax(y, x) || changed;
  }
  return Number.isFinite(d[h - 1][w - 1]) ? d[h - 1][w - 1] : -1;
}
/** 묶음의 대표를 찾아 합치는 방법 */
function groups(size) {
  const parent = list(size, (i) => i);
  const find = (x) => {
    while (parent[x] !== x) x = parent[x] = parent[parent[x]];
    return x;
  };
  return { find, join: (a, b) => (parent[find(a)] = find(b)) };
}
function islands(g) {
  const w = g[0].length;
  const u = groups(g.length * w);
  g.forEach((row, y) => row.forEach((v, x) => {
    if (v && row[x + 1]) u.join(y * w + x, y * w + x + 1);
    if (v && g[y + 1]?.[x]) u.join(y * w + x, y * w + x + w);
  }));
  return g.flatMap((row, y) => row.filter((v, x) => v && u.find(y * w + x) === y * w + x)).length;
}
/** 사람마다 'A팀이면' '반대팀이면' 두 점을 두고 합친다 */
function teams(n, edges) {
  const u = groups(2 * n);
  for (const [a, b] of edges) u.join(a, b + n), u.join(a + n, b);
  return list(n, (i) => u.find(i) !== u.find(i + n)).every(Boolean);
}
const gridTest = (solve) => (g) => test(solve(g), [g.length, g[0].length], ...g);
const teamTest = (n, edges) => test(teams(n, edges), [n, edges.length], ...edges);

export const tests = {
  maze() {
    const r = random(83);
    const t = gridTest(maze);
    const open = (h, w, wall) => list(h, (y) => list(w, (x) => (y + x > 0 && y + x < h + w - 2 && wall(y, x) ? 1 : 0)));
    return [
      t([[0, 1, 0], [0, 0, 0], [1, 1, 0]]),
      t([[0]]),
      t([[0, 1], [1, 0]]),
      t(open(500, 500, () => r(4) === 0)),
      t(open(101, 60, (y, x) => y % 2 === 1 && x !== (y % 4 === 1 ? 59 : 0))),
    ];
  },
  islands() {
    const r = random(89);
    const t = gridTest(islands);
    return [
      t([[1, 1, 0], [0, 0, 1], [1, 0, 1]]),
      t([[0]]),
      t([[1, 0, 1], [0, 1, 0]]),
      t(list(500, () => list(500, () => r(2)))),
      t(list(500, () => list(500, () => 1))),
    ];
  },
  "two-teams"() {
    const r = random(97);
    const n = 50000;
    const split = list(100000, () => [r(n / 2) * 2, r(n / 2) * 2 + 1]);
    return [
      teamTest(4, [[0, 1], [1, 2], [2, 3], [3, 0]]),
      teamTest(3, [[0, 1], [1, 2], [2, 0]]),
      teamTest(5, [[3, 4]]),
      teamTest(6, [[0, 1], [2, 3], [3, 4], [4, 2]]),
      teamTest(n, split),
      teamTest(n, [...split.slice(0, 99999), [0, 2]]),
    ];
  },
};
