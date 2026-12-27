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

/** 끝 시각마다 가장 늦은 시작을 두고, 시각을 따라가며 최댓값을 구한다 */
function meetings(rows) {
  const last = 1000001;
  const latest = Array(last).fill(-1);
  for (const [s, e] of rows) latest[e] = Math.max(latest[e], s);
  const best = Array(last).fill(0);
  for (let t = 1; t < last; t++) best[t] = Math.max(best[t - 1], latest[t] >= 0 ? best[latest[t]] + 1 : 0);
  return best[last - 1];
}
/** 너비 우선으로 층을 센다. 이미 들른 곳은 건너뛴다 */
function jumps(reach) {
  const dist = Array(reach.length).fill(-1);
  dist[0] = 0;
  let next = 1;
  const queue = [0];
  for (const at of queue) {
    for (; next <= Math.min(at + reach[at], reach.length - 1); next++) {
      dist[next] = dist[at] + 1;
      queue.push(next);
    }
  }
  return dist.at(-1);
}
const meetingTest = (rows) => test(meetings(rows), rows.length, ...rows);
const jumpTest = (a) => test(jumps(a), a.length, a);

/** 답을 정해 놓고 되는지 본다: 적게 바라는 k명과 가장 큰 과자 k개를 짝짓는다 */
function happy(want, size) {
  const w = want.slice().sort((a, b) => a - b);
  const s = size.slice().sort((a, b) => a - b);
  const ok = (k) => k <= s.length && list(k, (i) => s[s.length - k + i] >= w[i]).every(Boolean);
  let [low, high] = [0, w.length];
  while (low < high) {
    const mid = (low + high + 1) >> 1;
    if (ok(mid)) low = mid;
    else high = mid - 1;
  }
  return low;
}
const cookieTest = (want, size) => test(happy(want, size), [want.length, size.length], want, size);

export const tests = {
  meetings() {
    const r = random(101);
    const any = (length) => () => {
      const s = r(1000000 - length);
      return [s, s + 1 + r(length)];
    };
    return [
      meetingTest([[0, 6], [1, 4], [3, 5], [5, 7], [6, 9]]),
      meetingTest([[0, 1]]),
      meetingTest([[0, 10], [1, 2], [2, 3], [3, 4]]),
      meetingTest([[0, 5], [4, 7], [6, 11]]),
      meetingTest(list(100000, any(500))),
      meetingTest(list(100000, any(100000))),
    ];
  },
  "stepping-stones"() {
    const r = random(103);
    return [
      jumpTest([2, 3, 1, 1, 4]),
      jumpTest([0]),
      jumpTest([1, 0, 1]),
      jumpTest([4, 1, 1, 3, 1, 1, 1]),
      jumpTest(list(100000, () => 1 + r(10))),
      jumpTest(list(100000, () => 1)),
      jumpTest(list(100000, (i) => Math.max(0, 50000 - i))),
    ];
  },
  "cookie-share"() {
    const r = random(239);
    return [
      cookieTest([3, 1, 2], [1, 1, 3]),
      cookieTest([5], [4]),
      cookieTest([5], [5]),
      cookieTest([10, 9, 8], [9, 100, 10]),
      cookieTest([2, 2], [1, 2, 3, 4]),
      cookieTest(list(100000, () => 1 + r(1000000000)), list(100000, () => 1 + r(1000000000))),
      cookieTest(list(100000, () => 1 + r(1000)), list(500, () => 1 + r(1000))),
    ];
  },
};
