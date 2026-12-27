import { readFileSync } from "node:fs";

function bestTrade(prices: number[]): number {
  // <solve> return -1;
  let cheapest = prices[0];
  let best = ⟦0⟧;
  for (const price of prices) {
    cheapest = ⟦Math.min(cheapest, price)⟧;
    best = Math.max(best, ⟦price - cheapest⟧);
  }
  return best;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const prices = Array.from({ length: n }, next);
console.log(bestTrade(prices));
