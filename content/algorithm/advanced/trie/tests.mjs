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

function counts(words, asked) {
  const count = new Map();
  for (const w of words) for (let i = 1; i <= w.length; i++) count.set(w.slice(0, i), (count.get(w.slice(0, i)) ?? 0) + 1);
  return asked.map((a) => count.get(a) ?? 0);
}
/** 위의 비트부터 1을 놓아 보고, 그렇게 되는 앞부분의 짝이 있는지 집합으로 확인한다 */
function bestXor(a) {
  let best = 0;
  for (let bit = 29; bit >= 0; bit--) {
    const heads = new Set(a.map((x) => x >> bit));
    const want = (best << 1) | 1;
    best = [...heads].some((h) => heads.has(h ^ want)) ? want : best << 1;
  }
  return best;
}
const wordTest = (words, asked) => ({
  stdin: test("", [words.length, asked.length], words, asked).stdin,
  expected: counts(words, asked).join("\n") + "\n",
});
const xorTest = (a) => test(bestXor(a), a.length, a);

/** 사전 순서로 놓으면 가장 많이 겹치는 단어가 바로 옆에 있다 */
function typing(words) {
  const sorted = words.slice().sort();
  const same = (a = "", b = "") => {
    let i = 0;
    while (i < a.length && a[i] === b[i]) i++;
    return i;
  };
  return sorted.reduce(
    (sum, w, i) => sum + Math.min(w.length, 1 + Math.max(same(w, sorted[i - 1]), same(w, sorted[i + 1]))),
    0,
  );
}
const typingTest = (words) => test(typing(words), words.length, words);

export const tests = {
  autocomplete() {
    const r = random(193);
    const word = (k) => () => list(1 + r(10), () => String.fromCharCode(97 + r(k))).join("");
    return [
      wordTest(["to", "tea", "ten", "tea"], ["te", "tea", "t", "x", "teas"]),
      wordTest(["a"], ["a"]),
      wordTest(["abc", "b"], ["abcd", "bc", "ab"]),
      wordTest(list(10000, word(26)), list(10000, word(26))),
      wordTest(list(10000, word(2)), list(10000, word(2))),
    ];
  },
  "best-xor"() {
    const r = random(197);
    return [
      xorTest([3, 10, 5, 25, 2, 8]),
      xorTest([7, 7]),
      xorTest([0, 1073741823]),
      xorTest([8, 9, 10]),
      xorTest(list(20000, () => r(1073741824))),
      xorTest(list(20000, () => 536870912 + r(30000))),
    ];
  },
  "shortest-prefix"() {
    const r = random(281);
    const many = (n, k) => {
      const words = new Set();
      while (words.size < n) words.add(list(1 + r(10), () => String.fromCharCode(97 + r(k))).join(""));
      return [...words];
    };
    return [
      typingTest(["tea", "ten", "to"]),
      typingTest(["hello"]),
      typingTest(["to", "tom", "t"]),
      typingTest(["a", "b", "c"]),
      typingTest(many(10000, 26)),
      typingTest(many(10000, 3)),
    ];
  },
};
