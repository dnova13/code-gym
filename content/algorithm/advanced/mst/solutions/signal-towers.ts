import { readFileSync } from "node:fs";

function connectTowers(spots: number[][]): number {
  // <solve> return -1;
  const n = spots.length;
  const cost: number[] = Array(n).fill(Infinity); // 덩어리에서 그 탑까지의 가장 싼 선 하나
  const left = new Set(cost.keys()); // 아직 안 이은 탑
  cost[0] = ⟦0⟧;
  let total = 0;
  while (left.size > 0) {
    let at = -1;
    for (const i of left) if (at === -1 || ⟦cost[i] < cost[at]⟧) at = i;
    left.⟦delete(at)⟧;
    total += ⟦cost[at]⟧;
    for (const i of left) {
      const line = Math.abs(spots[at][0] - spots[i][0]) + Math.abs(spots[at][1] - spots[i][1]);
      cost[i] = Math.min(cost[i], ⟦line⟧); // 합이 아니라 선 하나
    }
  }
  return total;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const spots = Array.from({ length: n }, () => Array.from({ length: 2 }, next));
console.log(connectTowers(spots));
