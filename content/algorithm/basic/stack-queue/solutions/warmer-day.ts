import { readFileSync } from "node:fs";

function daysToWait(temps: number[]): number[] {
  // <solve> return [];
  const wait: number[] = Array(temps.length).fill(0);
  const open: number[] = []; // 아직 답을 못 찾은 날의 번호
  for (let i = 0; i < temps.length; i++) {
    while (open.length > 0 && ⟦temps[open[open.length - 1]] < temps[i]⟧) {
      const day = open.⟦pop()⟧!;
      wait[day] = ⟦i - day⟧;
    }
    open.push(⟦i⟧);
  }
  return wait;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const temps = Array.from({ length: n }, next);
console.log(daysToWait(temps).join(" "));
