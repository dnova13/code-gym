import { readFileSync } from "node:fs";

function lonelyPair(a: number[]): number[] {
  // <solve> return [];
  const mixed = a.reduce((x, y) => ⟦x ^ y⟧); // 두 번호의 XOR만 남는다
  const bit = ⟦mixed & -mixed⟧; // 두 번호가 다른 비트 하나
  const first = a.filter((x) => ⟦x & bit⟧).reduce((x, y) => x ^ y);
  const second = ⟦mixed ^ first⟧;
  return [Math.min(first, second), Math.max(first, second)];
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const a = Array.from({ length: n }, next);
console.log(lonelyPair(a).join(" "));
