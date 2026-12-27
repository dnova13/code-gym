import { readFileSync } from "node:fs";

function cheapestFlight(n: number, k: number, flights: number[][]): number {
  // <solve> return -1;
  const dist = new Array<number>(n + 1).fill(Infinity);
  dist[1] = 0;
  for (let round = 0; round <= ⟦k⟧; round++) { // 갈아타기 k번이면 비행기는 k+1번
    const before = ⟦[...dist]⟧; // 지난 바퀴의 값을 따로 둔다
    for (const [from, to, cost] of flights) {
      dist[to] = Math.min(dist[to], ⟦before[from] + cost⟧);
    }
  }
  return dist[n] === Infinity ? -1 : dist[n];
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const m = next();
const k = next();
const flights = Array.from({ length: m }, () => Array.from({ length: 3 }, next));
console.log(cheapestFlight(n, k, flights));
