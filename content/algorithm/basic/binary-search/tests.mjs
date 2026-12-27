// 큰 입력은 매번 같은 값이 나오도록 직접 만든 난수로 만든다.
// 기댓값은 풀이와 다른 방법으로 구해서 모범 답안을 확인하는 데도 쓴다.
function random(seed) {
  let state = seed;
  return (max) => {
    state = (state * 48271) % 2147483647;
    return state % max;
  };
}
const join = (...lines) => lines.map((l) => (Array.isArray(l) ? l.join(" ") : l)).join("\n") + "\n";

function findCase(nums, queries) {
  const position = new Map(nums.map((n, i) => [n, i]));
  return {
    stdin: join([nums.length, queries.length], nums, queries),
    expected: join(...queries.map((q) => position.get(q) ?? -1)),
  };
}

function countCase(nums, queries) {
  const count = new Map();
  for (const n of nums) count.set(n, (count.get(n) ?? 0) + 1);
  return {
    stdin: join([nums.length, queries.length], nums, queries),
    expected: join(...queries.map((q) => count.get(q) ?? 0)),
  };
}

/** 날짜 하나씩 늘려 보는 대신 경계 합 후보를 직접 확인하는 느린 방법 (작은 입력용) */
function slowPlan(pages, days) {
  let best = Infinity;
  const go = (index, left, worst) => {
    if (index === pages.length) return void (best = Math.min(best, worst));
    if (left === 0) return;
    let sum = 0;
    for (let i = index; i < pages.length; i++) {
      sum += pages[i];
      go(i + 1, left - 1, Math.max(worst, sum));
    }
  };
  go(0, days, 0);
  return best;
}
const planCase = (pages, days, answer = slowPlan(pages, days)) => ({
  stdin: join([pages.length, days], pages),
  expected: `${answer}\n`,
});

export const tests = {
  find() {
    const r = random(7);
    const nums = Array.from({ length: 50000 }, (_, i) => i * 7 + r(7));
    const queries = Array.from({ length: 50000 }, () => 350000 - r(5000));
    return [
      findCase([10, 13, 20, 21, 35], [20, 10, 35, 14]),
      findCase([5], [5, 4, 6]),
      findCase([1, 2, 3, 4], [1, 2, 3, 4, 0, 9]),
      findCase(nums, queries),
    ];
  },
  "count-same"() {
    const r = random(11);
    const nums = Array.from({ length: 50000 }, () => r(100)).sort((a, b) => a - b);
    return [
      countCase([60, 70, 70, 70, 85, 90], [70, 60, 90, 80]),
      countCase([3, 3, 3], [3, 2, 4]),
      countCase([1], [1]),
      countCase(nums, Array.from({ length: 50000 }, () => r(110))),
    ];
  },
  "reading-plan"() {
    const r = random(13);
    const small = Array.from({ length: 9 }, () => 1 + r(20));
    return [
      planCase([5, 3, 4, 2, 6], 3),
      planCase([7, 7, 7], 3),
      planCase([4, 9, 2], 1),
      planCase(small, 4),
      planCase(small, 7),
      // 모두 10쪽이면 하루에 100000 / 500 = 200장, 2000쪽이 답이다
      planCase(Array(100000).fill(10), 500, 2000),
    ];
  },
};
