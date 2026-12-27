import { readFileSync } from "node:fs";

function bestParty(boss: number[], joy: number[]): number {
  // <solve> return -1;
  const come = [...joy]; // 내가 올 때, 내 아래의 가장 큰 합
  const stay = joy.map(() => 0); // 내가 안 올 때
  for (let i = boss.length - 1; i > 0; i--) { // 부하가 늘 뒤에 있으니 부하부터 정해진다
    const up = ⟦boss[i] - 1⟧;
    come[up] += ⟦stay[i]⟧; // 상사가 오면 나는 못 온다
    stay[up] += ⟦Math.max(come[i], stay[i])⟧; // 상사가 안 오면 나는 마음대로
  }
  return Math.max(come[0], stay[0]);
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const boss = Array.from({ length: n }, next);
const joy = Array.from({ length: n }, next);
console.log(bestParty(boss, joy));
