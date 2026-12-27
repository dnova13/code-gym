import { readFileSync } from "node:fs";

function loopLength(next: number[]): number {
  // <solve> return -1;
  let [slow, fast] = [0, 0];
  do {
    if (fast === -1 || ⟦next[fast] === -1⟧) return 0; // 밖으로 나갔다
    slow = next[slow];
    fast = ⟦next[next[fast]]⟧;
  } while (⟦slow !== fast⟧);

  let count = 1;
  for (let at = next[slow]; at !== ⟦slow⟧; at = next[at]) count++;
  return count;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const read = () => Number(input[at++]);
const n = read();
const next = Array.from({ length: n }, read);
console.log(loopLength(next));
