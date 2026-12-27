import { readFileSync } from "node:fs";

function uniqueRun(s: string): number {
  // <solve> return -1;
  const last = new Map<string, number>(); // 글자가 마지막으로 나온 자리
  let [l, best] = [0, 0];
  for (let r = 0; r < s.length; r++) {
    l = Math.⟦max⟧(l, (last.get(s[r]) ?? -1) + 1);
    last.set(s[r], ⟦r⟧);
    best = Math.max(best, ⟦r - l + 1⟧);
  }
  return best;
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const s = input[at++];
console.log(uniqueRun(s));
