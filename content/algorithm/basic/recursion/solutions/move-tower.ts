import { readFileSync } from "node:fs";

function moveTower(n: number): string[] {
  // <solve> return [];
  const moves: string[] = [];
  function move(count: number, from: number, to: number): void {
    if (count === ⟦0⟧) return;
    const rest = ⟦6 - from - to⟧; // 남는 막대
    move(count - 1, from, ⟦rest⟧);
    moves.push(`${from}>${to}`);
    move(count - 1, ⟦rest⟧, to);
  }
  move(n, 1, 3);
  return moves;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
console.log(moveTower(n).join("\n"));
