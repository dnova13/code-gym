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

/** 다음에 찾을 자리를 한 칸씩 옮기며 언어에 있는 찾기를 쓴다 */
function countWord(text, word) {
  let count = 0;
  for (let at = text.indexOf(word); at >= 0; at = text.indexOf(word, at + 1)) count++;
  return count;
}
/** 이어 붙인 글 안에서 자기 자신을 다시 만나는 가장 빠른 자리 */
const unit = (s) => (s + s).indexOf(s, 1);
const ends = (s) => list(s.length, (i) => s.length - i).filter((k) => s.startsWith(s.slice(s.length - k)));
const wordTest = (text, word, count = countWord(text, word)) => test(count, text, word);

export const tests = {
  "find-word"() {
    const r = random(293);
    const word = (n, k) => list(n, () => String.fromCharCode(97 + r(k))).join("");
    return [
      wordTest("aaaa", "aa"),
      wordTest("abcabcab", "abcab"),
      wordTest("abc", "abcd"),
      wordTest("z", "z"),
      wordTest(word(100000, 2), "abaab"),
      wordTest(word(100000, 26), word(3, 26)),
      wordTest("a".repeat(100000), "a".repeat(50000), 50001),
      wordTest("a".repeat(100000), "a".repeat(49999) + "b", 0),
      wordTest("ab".repeat(50000), "ab".repeat(20000) + "a", 30000),
    ];
  },
  "repeat-unit"() {
    const r = random(307);
    const word = (n, k) => list(n, () => String.fromCharCode(97 + r(k))).join("");
    return [
      ...["abcabcabc", "abcab", "z", "aaaa", "abababa", "aabaab"].map((s) => test(unit(s), s)),
      test(12500, word(12500, 26).repeat(8)),
      test(1, "a".repeat(100000)),
      test(100000, "a".repeat(99999) + "b"),
      test(2, "ab".repeat(50000)),
    ];
  },
  "same-ends"() {
    return [
      ...["ababa", "a", "abc", "aaaa", "abacabadabacaba"].map((s) => test(ends(s), s)),
      test(list(15000, (i) => 30000 - 2 * i), "ab".repeat(15000)),
      test(list(30000, (i) => 30000 - i), "a".repeat(30000)),
      test([30000], "a".repeat(29999) + "b"),
    ];
  },
};
