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

/** 동전을 하나씩 늘려 가며 만들 수 있는 금액을 넓혀 간다 */
function coins(unit, amount) {
  const seen = new Set([0]);
  let level = [0];
  for (let count = 0; level.length; count++) {
    if (level.includes(amount)) return count;
    const next = [];
    for (const x of level) {
      for (const c of unit) if (x + c <= amount && !seen.has(x + c)) seen.add(x + c), next.push(x + c);
    }
    level = next;
  }
  return -1;
}
/** 더 가벼우면서 더 가치 있는 것이 없는 조합만 남긴다 */
function pack(items, limit) {
  let front = [[0, 0]];
  for (const [w, v] of items) {
    const all = [...front, ...front.map(([a, b]) => [a + w, b + v])].filter(([a]) => a <= limit).sort((x, y) => x[0] - y[0] || y[1] - x[1]);
    let top = -1;
    front = all.filter(([, b]) => b > top && ((top = b), true));
  }
  return front.at(-1)[1];
}
/** 같은 글자의 자리를 거꾸로 늘어놓고 가장 긴 증가 수열을 구한다 */
function common(a, b) {
  const tails = [];
  for (const c of a) {
    for (let j = b.length - 1; j >= 0; j--) {
      if (b[j] !== c) continue;
      const at = tails.findIndex((t) => t >= j);
      tails[at < 0 ? tails.length : at] = j;
    }
  }
  return tails.length;
}
const coinTest = (unit, amount) => test(coins(unit, amount), [unit.length, amount], unit);
const packTest = (items, limit) => test(pack(items, limit), [items.length, limit], ...items);
const commonTest = (a, b) => test(common(a, b), a, b);

export const tests = {
  "coin-change": () => [
    coinTest([1, 3, 4], 6),
    coinTest([5, 10], 3),
    coinTest([7], 0),
    coinTest([5, 3], 11),
    coinTest([10000, 9999], 10000),
    coinTest([186, 419, 83, 408], 6249),
    coinTest(list(20, (i) => 2 * i + 2), 9999),
    coinTest(list(20, (i) => 3 * i + 1), 10000),
  ],
  knapsack() {
    const r = random(131);
    return [
      packTest([[6, 13], [4, 8], [3, 6], [5, 12]], 7),
      packTest([[5, 9]], 4),
      packTest([[1, 10]], 10),
      packTest([[3, 5], [3, 5], [3, 5]], 6),
      packTest(list(100, () => [1 + r(500), 1 + r(10000)]), 10000),
    ];
  },
  "common-letters"() {
    const r = random(137);
    const word = (n, k) => list(n, () => String.fromCharCode(65 + r(k))).join("");
    return [
      commonTest("ACAYKP", "CAPCAK"),
      commonTest("A", "B"),
      commonTest("ABC", "ABC"),
      commonTest("AAAA", "AA"),
      commonTest(word(1000, 4), word(1000, 4)),
      commonTest(word(1000, 26), word(700, 26)),
    ];
  },
};
