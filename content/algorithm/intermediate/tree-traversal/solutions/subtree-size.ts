import { readFileSync } from "node:fs";

function teamSizes(boss: number[]): number[] {
  // <solve> return [];
  const size = new Array<number>(boss.length).fill(0);
  for (let i = ⟦boss.length - 1⟧; i ⟦>= 1⟧; i--) { // 부하가 늘 뒤에 있으니 뒤에서부터 보면 부하가 먼저 끝난다
    size[⟦boss[i] - 1⟧] += ⟦size[i] + 1⟧; // 내 부하들과 나
  }
  return size;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const boss = Array.from({ length: n }, next);
console.log(teamSizes(boss).join(" "));
