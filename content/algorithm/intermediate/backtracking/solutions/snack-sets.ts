import { readFileSync } from "node:fs";

function snackSets(target: number, prices: number[]): string[] {
  // <solve> return [];
  const out: string[] = [];
  const picked: number[] = [];
  function pick(start: number, left: number): void {
    if (left === 0) {
      out.push(picked.join("+"));
      return;
    }
    for (let i = start; i < prices.length; i++) {
      if (⟦prices[i] > left⟧) break; // 뒤는 더 비싸다
      picked.push(prices[i]);
      pick(⟦i⟧, ⟦left - prices[i]⟧);
      ⟦picked.pop()⟧;
    }
  }
  pick(0, target);
  return out;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const target = next();
const prices = Array.from({ length: n }, next);
console.log(snackSets(target, prices).join("\n"));
