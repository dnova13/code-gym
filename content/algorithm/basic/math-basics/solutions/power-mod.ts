import { readFileSync } from "node:fs";

function powerMod(a: number, b: number, m: number): number {
  // <solve> return -1;
  let [result, base] = [⟦1 % m⟧, a % m];
  while (b > 0) {
    if (⟦b % 2 === 1⟧) result = (result * base) % m; // 홀수면 하나를 꺼내 곱한다
    base = ⟦(base * base) % m⟧; // 밑을 제곱하면 지수가 반이 된다
    b = ⟦Math.floor(b / 2)⟧;
  }
  return result;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const a = next();
const b = next();
const m = next();
console.log(powerMod(a, b, m));
