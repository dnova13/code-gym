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

/** 재귀 없이, 원판마다 도는 방향으로 순서를 구한다 */
function tower(n) {
  const at = Array(n).fill(0);
  const step = (disk) => ((n - disk) % 2 === 1 ? 2 : 1); // 홀짝에 따라 도는 방향이 다르다
  return list(2 ** n - 1, (i) => {
    const disk = 31 - Math.clz32((i + 1) & -(i + 1)); // 이번에 움직일 원판
    const from = at[disk];
    at[disk] = (from + step(disk)) % 3;
    return `${from + 1}>${at[disk] + 1}`;
  });
}
/** 가장 안쪽 대괄호부터 하나씩 펼친다 */
function unfold(s) {
  while (s.includes("[")) s = s.replace(/(\d+)\[([a-z]*)\]/g, (_, n, text) => text.repeat(Number(n)));
  return s;
}
/** 작은 크기부터 하나씩 쓸 수 있게 하며 방법 수를 더해 간다 */
function splits(n, k) {
  const ways = [1, ...list(n, () => 0)];
  for (let size = 1; size <= k; size++) for (let i = size; i <= n; i++) ways[i] += ways[i - size];
  return ways[n];
}

export const tests = {
  "move-tower": () => [2, 1, 3, 4, 14].map((n) => ({ stdin: `${n}\n`, expected: tower(n).join("\n") + "\n" })),
  unfold: () =>
    ["2[ab]c", "2[a3[b]]", "abc", "10[z]", "x2[y2[z]w]3[k]", "3[]a", "2[".repeat(12) + "ab" + "]".repeat(12), "99[10[abcdefghij]x]"].map((s) =>
      test(unfold(s), s),
    ),
  "candy-split"() {
    return [[4, 3], [1, 1], [5, 5], [3, 10], [10, 1], [30, 7], [40, 40]].map(([n, k]) => test(splits(n, k), [n, k]));
  },
};
