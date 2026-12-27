import { readFileSync } from "node:fs";

function minJumps(reach: number[]): number {
  // <solve> return -1;
  let [count, end, far] = [0, 0, 0]; // end: 지금 횟수로 갈 수 있는 끝, far: 한 번 더 뛰면 갈 수 있는 끝
  for (let i = 0; i < ⟦reach.length - 1⟧; i++) {
    far = Math.max(far, ⟦i + reach[i]⟧);
    if (i === ⟦end⟧) {
      if (⟦far === i⟧) return -1; // 더 나아가지 못한다
      count++;
      end = ⟦far⟧;
    }
  }
  return count;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const next = () => Number(input[at++]);
const n = next();
const reach = Array.from({ length: n }, next);
console.log(minJumps(reach));
