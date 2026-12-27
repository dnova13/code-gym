import { readFileSync } from "node:fs";

function unitLength(s: string): number {
  // <solve> return -1;
  const n = s.length;
  const fail = [0]; // fail[i]: s[0..i]에서 앞과 뒤가 같은 가장 긴 길이
  let k = 0;
  for (let i = 1; i < n; i++) {
    while (k > 0 && ⟦s[i] !== s[k]⟧) k = ⟦fail[k - 1]⟧;
    if (s[i] === s[k]) k++;
    fail.push(⟦k⟧);
  }
  const unit = ⟦n - k⟧; // 이만큼 밀면 자기 자신과 겹친다
  return ⟦n % unit⟧ === 0 ? unit : n; // 딱 나누어떨어져야 되풀이다
  // <end>
}

const input = readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const s = input[at++];
console.log(unitLength(s));
