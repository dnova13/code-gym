import { readFileSync } from "node:fs";

function shortestTour(n: number, dist: number[][]): number {
  // <solve> return -1;
  const full = 1 << n;
  // dp[들른 곳들][지금 있는 곳]: 가장 짧은 거리
  const dp = Array.from({ length: full }, () => new Array<number>(n).fill(Infinity));
  dp[⟦1⟧][0] = 0; // 0번 집에만 들렀다
  for (let seen = 1; seen < full; seen++) {
    for (let now = 0; now < n; now++) {
      if (dp[seen][now] === Infinity) continue;
      for (let to = 0; to < n; to++) {
        if (⟦(seen >> to) & 1⟧) continue; // 이미 들렀다
        const next = dp[⟦seen | (1 << to)⟧];
        next[to] = Math.min(next[to], dp[seen][now] + ⟦dist[now][to]⟧);
      }
    }
  }
  return Math.min(...dp[⟦full - 1⟧]);
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const dist = Array.from({ length: n }, () => Array.from({ length: n }, next));
console.log(shortestTour(n, dist));
