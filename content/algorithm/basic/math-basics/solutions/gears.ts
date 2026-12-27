import { readFileSync } from "node:fs";

function meetAgain(a: number, b: number): number {
  // <solve> return -1;
  let [x, y] = [a, b];
  while (⟦y !== 0⟧) [x, y] = [y, ⟦x % y⟧]; // 나머지가 0이 될 때까지
  return ⟦(a / x)⟧ * b; // x가 최대공약수. 먼저 나눠야 수가 작다
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const a = next();
const b = next();
console.log(meetAgain(a, b));
