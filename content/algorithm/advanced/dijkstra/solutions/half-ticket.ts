import { readFileSync } from "node:fs";

function cheapestTrip(n: number, roads: number[][]): number {
  // <solve> return -1;
  // 자리 번호 = 도시 * 2 + 할인권을 썼나(0, 1)
  const graph: [number, number][][] = Array.from({ length: n }, () => []);
  for (const [a, b, cost] of roads) {
    graph[a - 1].push([b - 1, cost]);
    graph[b - 1].push([a - 1, cost]);
  }
  const dist = new Array<number>(2 * n).fill(Infinity);
  const done = new Array<boolean>(2 * n).fill(false);
  dist[0] = 0;
  while (true) {
    let now = -1; // 아직 안 정한 자리 중 가장 가까운 곳
    for (let i = 0; i < 2 * n; i++) {
      if (!done[i] && dist[i] < (dist[now] ?? Infinity)) now = i;
    }
    if (now < 0) break;
    done[now] = true;
    const used = now % 2;
    for (const [to, cost] of graph[(now - used) / 2]) {
      const [keep, use] = [⟦to * 2 + used⟧, ⟦to * 2 + 1⟧];
      dist[keep] = Math.min(dist[keep], dist[now] + cost); // 할인권을 쓰지 않고 간다
      if (⟦used === 0⟧) dist[use] = Math.min(dist[use], dist[now] + ⟦Math.floor(cost / 2)⟧); // 여기서 쓴다
    }
  }
  const best = Math.min(dist[2 * n - 2], dist[2 * n - 1]);
  return best === Infinity ? -1 : best;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const m = next();
const roads = Array.from({ length: m }, () => Array.from({ length: 3 }, next));
console.log(cheapestTrip(n, roads));
