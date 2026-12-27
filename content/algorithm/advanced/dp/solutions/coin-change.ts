import { readFileSync } from "node:fs";

function minCoins(amount: number, unit: number[]): number {
  // <solve> return -1;
  const best: number[] = Array(amount + 1).fill(⟦amount + 1⟧); // 답이 될 수 없는 큰 수
  best[0] = ⟦0⟧;
  for (let x = 1; x <= amount; x++) {
    for (const c of unit) {
      if (⟦c <= x⟧) best[x] = Math.min(best[x], ⟦best[x - c] + 1⟧);
    }
  }
  return best[amount] > amount ? -1 : best[amount];
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const units = next();
const amount = next();
const unit = Array.from({ length: units }, next);
console.log(minCoins(amount, unit));
