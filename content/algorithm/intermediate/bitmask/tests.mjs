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

function lonely(a) {
  const once = new Set();
  for (const x of a) if (!once.delete(x)) once.add(x);
  return [...once].sort((x, y) => x - y);
}
/** 한 명씩 늘려 가며 만들 수 있는 기술 집합을 모두 모은다 */
function team(people, s) {
  const all = 2 ** s - 1;
  let reached = new Set([0]);
  for (let count = 0; count <= people.length; count++) {
    if (reached.has(all)) return count;
    reached = new Set([...reached].flatMap((have) => people.map((p) => have | p)));
  }
  return -1;
}
const lonelyTest = (a) => test(lonely(a), a.length, a);
const teamTest = (people, s) => test(team(people, s), [people.length, s], people);

export const tests = {
  "lonely-pair"() {
    const r = random(113);
    const ids = [...new Set(list(100100, () => r(1000000001)))].slice(0, 100001);
    const socks = [...ids.slice(2), ...ids].sort((a, b) => ((a * 7919) % 100003) - ((b * 7919) % 100003));
    return [
      lonelyTest([3, 8, 3, 5]),
      lonelyTest([9, 1]),
      lonelyTest([0, 4, 7, 7]),
      lonelyTest([2, 3, 6, 6, 1000000000, 1000000000]),
      lonelyTest(socks),
    ];
  },
  "skill-team"() {
    const r = random(127);
    return [
      teamTest([1, 6, 3, 4], 3),
      teamTest([1, 2], 3),
      teamTest([1], 1),
      teamTest([0, 0, 7], 3),
      teamTest(list(16, (i) => 1 << i), 16),
      teamTest(list(16, () => r(1024) & r(1024)), 10),
      teamTest(list(16, () => r(1 << 20) & r(1 << 20) | 1 << r(20)), 20),
    ];
  },
};
