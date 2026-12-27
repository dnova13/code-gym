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

/** 정렬한 뒤 양쪽에서 좁혀 가며 센다 */
function pairs(nums, target) {
  const a = [...nums].sort((x, y) => x - y);
  let [i, j, count] = [0, a.length - 1, 0];
  while (i < j) {
    const sum = a[i] + a[j];
    if (sum < target) i++;
    else if (sum > target) j--;
    else if (a[i] === a[j]) {
      count += ((j - i + 1) * (j - i)) / 2;
      break;
    } else {
      let [l, r] = [1, 1];
      while (a[i + l] === a[i]) l++;
      while (a[j - r] === a[j]) r++;
      count += l * r;
      i += l;
      j -= r;
    }
  }
  return count;
}
function streak(days) {
  const a = [...days].sort((x, y) => x - y);
  let [best, run] = [1, 1];
  for (let i = 1; i < a.length; i++) {
    if (a[i] === a[i - 1] + 1) run++;
    else if (a[i] !== a[i - 1]) run = 1;
    best = Math.max(best, run);
  }
  return best;
}
/** 글자별 개수를 이름으로 삼아 센다 */
function groups(words) {
  const key = (w) => list(26, (c) => [...w].filter((x) => x.charCodeAt(0) === 97 + c).length).join();
  return new Set(words.map(key)).size;
}

const pairTest = (nums, target) => test(pairs(nums, target), [nums.length, target], nums);
const groupTest = (words) => test(groups(words), words.length, words);
const streakTest = (days) => test(streak(days), days.length, days);

export const tests = {
  "pair-sum"() {
    const r = random(3);
    return [
      pairTest([1, 5, 3, 3, 1], 6),
      pairTest([3], 6),
      pairTest([0, 0, 0, 0], 0),
      pairTest([-5, 5, 10, -10, 7], 0),
      pairTest(list(100000, () => r(2001) - 1000), 7),
      pairTest(list(100000, () => 5), 10),
    ];
  },
  "anagram-groups"() {
    const r = random(5);
    const word = (len, kinds) => list(len, () => String.fromCharCode(97 + r(kinds))).join("");
    return [
      groupTest(["stop", "post", "cat", "spot", "act"]),
      groupTest(["a"]),
      groupTest(["ab", "aab", "abb", "ba"]),
      groupTest(list(20000, () => word(1 + r(6), 4))),
    ];
  },
  "longest-streak"() {
    const r = random(7);
    return [
      streakTest([10, 4, 20, 1, 3, 2]),
      streakTest([7]),
      streakTest([5, 5, 6, 6, 9]),
      streakTest(list(100000, (i) => (i * 7919) % 100000)),
      streakTest(list(100000, () => r(150000))),
    ];
  },
};
