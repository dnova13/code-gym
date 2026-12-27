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

/** 넣은 수의 깊이는, 앞서 넣은 것 중 바로 아래 값과 바로 위 값의 깊이 가운데 큰 쪽 + 1 */
function depthOf(a) {
  const depth = new Map();
  for (const x of a) {
    let [low, high] = [-Infinity, Infinity];
    for (const y of depth.keys()) {
      if (y < x && y > low) low = y;
      if (y > x && y < high) high = y;
    }
    depth.set(x, 1 + Math.max(depth.get(low) ?? 0, depth.get(high) ?? 0));
  }
  return Math.max(...depth.values());
}
/** 위에서부터 '이 값과 이 값 사이여야 한다'는 범위를 들고 내려간다 */
function valid(nodes) {
  const stack = [[1, -Infinity, Infinity]];
  while (stack.length > 0) {
    const [at, low, high] = stack.pop();
    if (at === 0) continue;
    const [value, left, right] = nodes[at - 1];
    if (value <= low || value >= high) return false;
    stack.push([left, low, value], [right, value, high]);
  }
  return true;
}
/** 맨 위에서 저마다 내려간 길을 적고, 마지막으로 함께 지난 곳을 찾는다 */
function meeting(nodes, x, y) {
  const path = (goal) => {
    const seen = [];
    for (let at = 1; at > 0; ) {
      const [value, left, right] = nodes[at - 1];
      seen.push(value);
      at = value === goal ? 0 : goal < value ? left : right;
    }
    return seen;
  };
  const other = new Set(path(y));
  return path(x).filter((v) => other.has(v)).at(-1);
}
/** 정렬된 값으로 트리를 만든다. pick은 구간에서 맨 위에 둘 자리를 고른다 */
function build(values, pick) {
  const nodes = [];
  const stack = [[0, values.length, -1, 0]];
  while (stack.length > 0) {
    const [low, high, parent, side] = stack.pop();
    if (low >= high) continue;
    const mid = pick(low, high);
    nodes.push([values[mid], 0, 0]);
    if (parent >= 0) nodes[parent][side] = nodes.length;
    stack.push([mid + 1, high, nodes.length - 1, 2], [low, mid, nodes.length - 1, 1]);
  }
  return nodes;
}
const depthTest = (a) => test(depthOf(a), a.length, a);
const validTest = (nodes) => test(valid(nodes), nodes.length, ...nodes);
const meetTest = (x, y, nodes) => test(meeting(nodes, x, y), [nodes.length, x, y], ...nodes);

export const tests = {
  "tree-depth"() {
    const r = random(311);
    const different = (n) => {
      const seen = new Set();
      while (seen.size < n) seen.add(1 + r(1000000));
      return [...seen];
    };
    return [
      depthTest([5, 3, 8, 1, 4]),
      depthTest([9]),
      depthTest([1, 2, 3, 4]),
      depthTest([10, 1, 9, 2, 8]),
      depthTest(different(3000)),
      depthTest(list(3000, (i) => i + 1)),
      depthTest(list(3000, (i) => 3000 - i)),
    ];
  },
  "is-bst"() {
    const r = random(313);
    const values = list(20000, (i) => i * 3 + 1);
    const any = (low, high) => low + r(high - low);
    const broken = build(values, any);
    // 바로 위와는 맞지만 더 위와는 어긋나는 값을 하나 넣는다
    const deep = [[10, 2, 3], [5, 0, 0], [20, 4, 0], [7, 0, 0]];
    broken[broken.findIndex(([v, l, right]) => v > 30000 && l === 0 && right === 0)][0] = 2;
    return [
      validTest([[5, 2, 3], [3, 0, 0], [8, 0, 0]]),
      validTest(deep),
      validTest([[1, 0, 0]]),
      validTest([[4, 2, 0], [4, 0, 0]]),
      validTest([[4, 0, 2], [3, 0, 0]]),
      validTest(build(values, any)),
      validTest(build(values, (low) => low)),
      validTest(build(values, (_, high) => high - 1)),
      validTest(broken),
    ];
  },
  "common-boss"() {
    const r = random(317);
    const values = list(20000, (i) => i * 3 + 1);
    const nodes = build(values, (low, high) => low + r(high - low));
    const small = [[6, 2, 3], [2, 4, 5], [9, 0, 0], [1, 0, 0], [4, 0, 0]];
    return [
      meetTest(1, 4, small),
      meetTest(4, 9, small),
      meetTest(4, 2, small),
      meetTest(7, 7, [[7, 0, 0]]),
      meetTest(values[100], values[130], nodes),
      meetTest(values[19999], values[0], nodes),
      meetTest(values[19000], values[19998], build(values, (low) => low)),
    ];
  },
};
