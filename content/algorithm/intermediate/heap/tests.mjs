// 기댓값은 힙을 쓰지 않는 방법(정렬, 두 줄 서기, 우선순위별 줄)으로 구한다
function random(seed) {
  let state = seed;
  return (max) => {
    state = (state * 48271) % 2147483647;
    return state % max;
  };
}
const topCase = (nums, k) => ({
  stdin: `${nums.length} ${k}\n${nums.join(" ")}\n`,
  expected: `${[...nums].sort((a, b) => b - a).slice(0, k).join(" ")}\n`,
});

/** 정렬한 줄과 합친 묶음의 줄, 두 줄의 앞만 비교해서 구한다 */
function mergeCost(sizes) {
  const first = [...sizes].sort((a, b) => a - b);
  const merged = [];
  let i = 0;
  let j = 0;
  const take = () => (j >= merged.length || (i < first.length && first[i] <= merged[j]) ? first[i++] : merged[j++]);
  let cost = 0;
  for (let left = sizes.length; left > 1; left--) {
    const sum = take() + take();
    cost += sum;
    merged.push(sum);
  }
  return cost;
}
const mergeCase = (sizes) => ({ stdin: `${sizes.length}\n${sizes.join(" ")}\n`, expected: `${mergeCost(sizes)}\n` });

function deskCase(events) {
  const lines = new Map();
  const heads = new Map();
  let id = 0;
  const out = [];
  for (const p of events) {
    if (p !== null) {
      if (!lines.has(p)) lines.set(p, []), heads.set(p, 0);
      lines.get(p).push(++id);
      continue;
    }
    const waiting = [...lines.keys()].filter((key) => heads.get(key) < lines.get(key).length);
    if (waiting.length === 0) {
      out.push(0);
      continue;
    }
    const best = Math.max(...waiting);
    out.push(lines.get(best)[heads.get(best)]);
    heads.set(best, heads.get(best) + 1);
  }
  return {
    stdin: `${events.length}\n${events.map((p) => (p === null ? "2" : `1 ${p}`)).join("\n")}\n`,
    expected: `${out.join("\n")}\n`,
  };
}

export const tests = {
  "top-k"() {
    const r = random(17);
    return [
      topCase([70, 95, 60, 95, 88], 3),
      topCase([5], 1),
      topCase([3, 1, 2], 3),
      topCase(Array.from({ length: 100000 }, () => r(1000001)), 100),
    ];
  },
  "merge-cost"() {
    const r = random(19);
    return [
      mergeCase([2, 3, 4]),
      mergeCase([7]),
      mergeCase([1, 1, 1, 1, 10]),
      mergeCase(Array.from({ length: 50000 }, () => 1 + r(1000))),
    ];
  },
  "help-desk"() {
    const r = random(23);
    return [
      deskCase([3, 5, 5, null, null, null, null]),
      deskCase([null, 0, null]),
      deskCase([1, 2, null, 9, null, 2, null, null]),
      // 앞의 4만 건은 신청만, 나머지는 신청과 부르기가 섞인다
      deskCase(Array.from({ length: 50000 }, (_, i) => (i < 40000 || r(3) === 0 ? r(1001) : null))),
    ];
  },
};
